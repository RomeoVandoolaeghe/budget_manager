# Budget Manager – API

API REST de gestion de budget personnel mensuel, construite avec **NestJS 11** et **MongoDB** (Mongoose).

Elle permet de :

- définir, pour chaque mois, un **salaire** et un **pourcentage d'épargne** ;
- enregistrer des **dépenses**, soit des **charges fixes** (loyer, abonnements…), soit des **plaisirs** (dépenses variables) ;
- calculer un **tableau de bord mensuel** : total des charges fixes, montant à épargner, total des plaisirs dépensés et reste disponible pour les plaisirs.

---

## Sommaire

- [Démarrage](#démarrage)
- [Architecture](#architecture)
- [Modèles de données](#modèles-de-données)
- [Routes](#routes)
- [Logique de calcul du tableau de bord](#logique-de-calcul-du-tableau-de-bord)
- [Gestion des erreurs](#gestion-des-erreurs)
- [Limites connues](#limites-connues)
- [Tests manuels (Bruno)](#tests-manuels-bruno)

---

## Démarrage

### Prérequis

- Node.js et npm
- Une base MongoDB accessible

### Variables d'environnement

Créer un fichier `.env` à la racine du projet :

| Variable    | Obligatoire | Description                          | Défaut |
|-------------|-------------|--------------------------------------|--------|
| `MONGO_URL` | oui         | URI de connexion MongoDB             | –      |
| `PORT`      | non         | Port d'écoute du serveur HTTP        | `3000` |

### Commandes

```bash
npm install          # installation des dépendances
npm run start:dev    # lancement en mode développement (watch)
npm run start:prod   # lancement de la version compilée (dist/)
npm run build        # compilation
npm run test         # tests unitaires
npm run test:e2e     # tests end-to-end
npm run lint         # lint + correction automatique
```

### Swagger

Une documentation Swagger générée automatiquement est exposée sur **`http://localhost:3000/api`**.

### CORS

Le CORS est activé pour toutes les origines (`app.enableCors()`), afin de permettre l'appel depuis le front (`budget_manager_front`).

---

## Architecture

```
src/
├── main.ts                     # Bootstrap : CORS, Swagger, écoute du port
├── app.module.ts               # Module racine : .env, connexion MongoDB
├── app.controller.ts           # Route de base GET /
├── config/                     # Configuration mensuelle (salaire, % épargne)
│   ├── config.controller.ts
│   ├── config.service.ts
│   └── schemas/config.schema.ts
├── expenses/                   # Dépenses (charges fixes / plaisirs)
│   ├── expenses.controller.ts
│   ├── expenses.service.ts
│   └── schemas/expense.schema.ts
└── dashboard/                  # Calcul du tableau de bord mensuel
    ├── dashboard.controller.ts
    └── dashboard.service.ts
```

L'API n'utilise **aucun préfixe global** : les routes sont servies directement à la racine (`/config`, `/expenses`, `/dashboard`).

---

## Modèles de données

### `UserConfig` (collection `userconfigs`)

Configuration budgétaire d'un mois donné. Un index unique sur `(year, month)` garantit **une seule configuration par mois**.

| Champ        | Type                | Contraintes                  | Description                         |
|--------------|---------------------|------------------------------|-------------------------------------|
| `year`       | number              | requis                       | Année (ex. `2026`)                  |
| `month`      | number              | requis, entre 1 et 12        | Mois (ex. `7` pour juillet)         |
| `salary`     | number              | requis, défaut `0`           | Salaire du mois                     |
| `categories` | `CategoryConfig[]`  | –                            | Répartition en pourcentages         |
| `createdAt` / `updatedAt` | Date   | automatique (timestamps)     |                                     |

`CategoryConfig` :

| Champ        | Type   | Contraintes          |
|--------------|--------|----------------------|
| `name`       | string | requis               |
| `percentage` | number | requis, entre 0 et 100 |

> Actuellement, la seule catégorie gérée est `Epargne`.

### `Expense` (collection `expenses`)

| Champ      | Type                        | Contraintes                         | Description                                           |
|------------|-----------------------------|-------------------------------------|-------------------------------------------------------|
| `id`       | string (UUID)               | requis, unique, généré par l'API    | Identifiant fonctionnel de la dépense                 |
| `year`     | number                      | optionnel                           | Année de la dépense                                   |
| `month`    | number                      | optionnel                           | Mois de la dépense                                    |
| `title`    | string                      | requis                              | Libellé (ex. `Loyer`)                                 |
| `amount`   | number                      | requis                              | Montant                                               |
| `type`     | `FIXED` \| `VARIABLE`       | requis, défaut `VARIABLE`           | `FIXED` = charge fixe, `VARIABLE` = plaisir           |
| `Category` | string                      | requis, déduit du `type` par l'API  | `Charges fixes` (FIXED) ou `Plaisirs` (VARIABLE)      |
| `date`     | Date                        | requis, défaut = date de création   | Date d'enregistrement                                 |
| `_id`, `createdAt`, `updatedAt` | – | automatiques (Mongo / timestamps)   |                                                       |

---

## Routes

| Méthode  | Route            | Description                                    |
|----------|------------------|------------------------------------------------|
| `GET`    | `/`              | Vérification que l'API répond                  |
| `GET`    | `/config`        | Récupère la configuration d'un mois            |
| `PUT`    | `/config`        | Crée ou met à jour la configuration d'un mois  |
| `POST`   | `/expenses`      | Crée une dépense                               |
| `GET`    | `/expenses`      | Récupère une dépense par son `id`              |
| `GET`    | `/expenses/all`  | Liste toutes les dépenses                      |
| `DELETE` | `/expenses`      | Supprime une dépense par son titre             |
| `GET`    | `/dashboard`     | Calcule le tableau de bord d'un mois           |

### `GET /`

Renvoie la chaîne `Hello World!`. Sert uniquement à vérifier que le serveur tourne.

---

### Configuration mensuelle

#### `GET /config?year={year}&month={month}`

Récupère la configuration (salaire + pourcentage d'épargne) du mois demandé.

| Paramètre (query) | Type   | Obligatoire |
|-------------------|--------|-------------|
| `year`            | number | oui         |
| `month`           | number | oui         |

**Exemple** : `GET /config?year=2026&month=12`

**Réponse 200**

```json
{
  "_id": "…",
  "year": 2026,
  "month": 12,
  "salary": 2500,
  "categories": [{ "name": "Epargne", "percentage": 20 }],
  "createdAt": "…",
  "updatedAt": "…"
}
```

**Erreurs** : `year` ou `month` manquant, ou aucune configuration pour ce mois → erreur 500 (voir [Gestion des erreurs](#gestion-des-erreurs)).

#### `PUT /config?year={year}&month={month}`

Crée la configuration du mois si elle n'existe pas, sinon la met à jour (*upsert*). Renvoie la configuration après modification.

| Paramètre (query) | Type   | Obligatoire |
|-------------------|--------|-------------|
| `year`            | number | oui         |
| `month`           | number | oui         |

**Body**

```json
{
  "salary": 2500,
  "percentages": { "epargne": 20 }
}
```

La liste `categories` est entièrement remplacée par `[{ "name": "Epargne", "percentage": <epargne> }]`.

---

### Dépenses

#### `POST /expenses`

Crée une dépense. L'API génère automatiquement :

- `id` : un UUID ;
- `Category` : `Charges fixes` si `type = FIXED`, sinon `Plaisirs` ;
- `date` : la date du jour.

**Body**

```json
{
  "year": 2026,
  "month": 12,
  "title": "Loyer",
  "amount": 800,
  "type": "FIXED"
}
```

| Champ    | Type                  | Obligatoire | Remarque                                                    |
|----------|-----------------------|-------------|-------------------------------------------------------------|
| `year`   | number                | non         | Nécessaire pour qu'un plaisir compte dans le tableau de bord |
| `month`  | number                | non         | Idem                                                        |
| `title`  | string                | oui         |                                                             |
| `amount` | number                | oui         |                                                             |
| `type`   | `FIXED` \| `VARIABLE` | oui         |                                                             |

**Réponse 201** : la dépense créée.

#### `GET /expenses?id={id}`

Récupère une dépense par son identifiant fonctionnel `id` (UUID généré à la création, et **non** le `_id` MongoDB).

**Erreur** : aucune dépense avec cet `id` → erreur 500.

#### `GET /expenses/all`

Renvoie la liste de toutes les dépenses, tous mois et tous types confondus. Aucun filtre ni pagination.

#### `DELETE /expenses`

Supprime **la première** dépense trouvée portant le titre donné, puis renvoie la dépense supprimée.

**Body**

```json
{ "title": "Loyer" }
```

**Erreur** : aucune dépense avec ce titre → erreur 500.

---

### Tableau de bord

#### `GET /dashboard?year={year}&month={month}`

Calcule la synthèse budgétaire du mois. `year` et `month` sont convertis en entiers (`ParseIntPipe`) : une valeur non numérique renvoie une **400**.

**Exemple** : `GET /dashboard?year=2026&month=12`

**Réponse 200**

```json
{
  "totalChargesFixes": 1200,
  "salary": 2500,
  "restePlaisir": 780,
  "totalPlaisirsDepenses": 260,
  "epargnePercentage": 20,
  "totalEpargne": 260
}
```

**Erreur** : aucune configuration pour ce mois → erreur 500.

---

## Logique de calcul du tableau de bord

1. Charger la configuration du mois (`salary`, pourcentage `Epargne`).
2. **Charges fixes** : somme de **toutes** les dépenses `FIXED`, **quel que soit leur mois**. Une charge fixe est donc considérée comme récurrente et s'applique à chaque mois.
3. **Plaisirs dépensés** : somme des dépenses `VARIABLE` du mois et de l'année demandés.
4. Calculs :

```
totalEpargne  = (salary − totalChargesFixes) × epargnePercentage / 100
restePlaisir  = salary − totalChargesFixes − totalEpargne − totalPlaisirsDepenses
```

L'épargne est donc calculée sur le **reste après charges fixes**, et non sur le salaire brut.

---

## Gestion des erreurs

Les services lèvent des `Error` JavaScript classiques et non des exceptions HTTP NestJS (`NotFoundException`, `BadRequestException`…). Toute erreur métier (ressource introuvable, paramètre manquant) est donc renvoyée au client sous la forme :

```json
{ "statusCode": 500, "message": "Internal server error" }
```

Le message détaillé n'apparaît que dans les logs serveur.

Seule exception : `GET /dashboard` renvoie une vraie **400** si `year` ou `month` n'est pas numérique.

---

## Limites connues

- **Codes HTTP** : les erreurs métier renvoient 500 au lieu de 400 ou 404 (voir ci-dessus).
- **Pas de validation des body** : aucun DTO ni `ValidationPipe`. Les contrôles reposent uniquement sur les contraintes du schéma Mongoose.
- **Typage des query sur `/config`** : `year` et `month` ne passent pas par `ParseIntPipe` et arrivent sous forme de chaîne.
- **Suppression par titre** : `DELETE /expenses` supprime par `title`, qui n'est pas unique, et lit ce titre dans le body d'une requête DELETE, que certains clients ou proxys ignorent. Une suppression par `id` (`DELETE /expenses/:id`) serait plus fiable.
- **Pas de mise à jour de dépense** : aucune route `PUT` ou `PATCH` sur `/expenses`.
- **Pas de filtre sur la liste** : `GET /expenses/all` ne permet pas de filtrer par mois ni par type.
- **Charges fixes globales** : une charge fixe ne peut pas être limitée à une période ; elle s'applique à tous les mois.
- **Une seule catégorie** : seule l'épargne est configurable en pourcentage.
- **Pas d'authentification** : l'API est mono-utilisateur et ouverte.
- **Swagger partiel** : seul le schéma `Expense` est annoté (`@ApiProperty`) ; les body et query ne sont pas décrits dans Swagger.

---

## Tests manuels (Bruno)

Une collection [Bruno](https://www.usebruno.com/) est disponible dans le dossier `Budget Manager/`, avec une requête par route :

- `Get Config.yml`, `Put config.yml`
- `Create expense.yml`, `Get Expense by id.yml`, `Get All Expenses.yml`, `Delete Expense by Title.yml`
- `Get Dashboard.yml`

### Frappe React Experiments

Testing and exploring React with Frappe

**Highly Experimental**

### Installation

You can install this app using the [bench](https://github.com/frappe/bench) CLI:

```bash
cd $PATH_TO_YOUR_BENCH
bench get-app $URL_OF_THIS_REPO --branch develop
bench install-app frappe_react_exp
```

### Running the webapp (frontend)

#### Development mode

CD into the frontend folder and install dependencies for first time

```bash
cd frontend
nvm use 20
yarn install
```

Run the app

```bash
yarn dev
```

### Contributing

This app uses `pre-commit` for code formatting and linting. Please [install pre-commit](https://pre-commit.com/#installation) and enable it for this repository:

```bash
cd apps/frappe_react_exp
pre-commit install
```

Pre-commit is configured to use the following tools for checking and formatting your code:

- ruff
- eslint
- prettier
- pyupgrade

### License

agpl-3.0

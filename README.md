# Project Environment Setup Guide

Welcome to the ISEgram project 🚀! Before running the application, you need to set up environment variables correctly. This guide will walk you through configuring the required `.env` files.

## Root `.env` File

At the root level, you need to define the ports used by different services in the `docker-compose.yml` file. Create a `.env` file at the root and add the following:

```ini
# Frontend
FRONTEND_PORT=3000

# User Service
USER_SERVICE_PORT=8081
USER_SERVICE_DB_PORT=5432

# Post Service
POST_SERVICE_PORT=8082
POST_SERVICE_DB_PORT=5433

# Auth Service
AUTH_SERVICE_PORT=5001
AUTH_SERVICE_DB_PORT=5434

# Activitypub
ACTIVITYPUB_SERVICE_PORT=5002

#Messaging Service
MESSAGING_SERVICE_PORT=5005
MESSAGING_SERVICE_DB_PORT=5435
```

## Service-Specific `.env` Files

Create a `envs/` root level directory. Inside create the following `.env` files and populate them accordingly.

### `envs/post-service.env`

```ini
# Post Service
POST_SERVICE_SPRING_DATASOURCE_URL=jdbc:postgresql://post-service-db:5432/post_management
POST_SERVICE_SPRING_DATASOURCE_USERNAME=<POST_SERVICE_DB_USERNAME>
POST_SERVICE_SPRING_DATASOURCE_PASSWORD=<POST_SERVICE_DB_PASSWORD>

POSTGRES_DB=post_management
POSTGRES_USER=<POSTGRES_USER>
POSTGRES_PASSWORD=<POSTGRES_PASSWORD>
POSTGRES_ROOT_PASSWORD=<POSTGRES_ROOT_PASSWORD>
```

### `envs/user-service.env`

```ini
# User Service
USER_SERVICE_SPRING_DATASOURCE_URL=jdbc:postgresql://user-service-db:5432/user_management
USER_SERVICE_SPRING_DATASOURCE_USERNAME=<USER_SERVICE_DB_USERNAME>
USER_SERVICE_SPRING_DATASOURCE_PASSWORD=<USER_SERVICE_DB_PASSWORD>

POSTGRES_DB=user_management
POSTGRES_USER=<POSTGRES_USER>
POSTGRES_PASSWORD=<POSTGRES_PASSWORD>
POSTGRES_ROOT_PASSWORD=<POSTGRES_ROOT_PASSWORD>
```

### `envs/auth-service.env`

```ini
# Auth Service
FLASK_APP=run.py
FLASK_ENV=production
AUTH_SERVICE_DATABASE_URI=postgresql://<AUTH_SERVICE_DB_USERNAME>:<AUTH_SERVICE_DB_PASSWORD>@authentication-service-db:5432/auth_management

POSTGRES_DB=auth_management
POSTGRES_USER=<POSTGRES_USER>
POSTGRES_PASSWORD=<POSTGRES_PASSWORD>
POSTGRES_ROOT_PASSWORD=<POSTGRES_ROOT_PASSWORD>
```

### `envs/messaging-service.env`

```ini
# Messaging Service
POSTGRES_DB=messaging
POSTGRES_USER=postgres
POSTGRES_PASSWORD=password
POSTGRES_ROOT_PASSWORD=password
POSTGRES_PORT=5432

FLASK_APP=messaging.py
FLASK_RUN_HOST=0.0.0.0
FLASK_RUN_PORT=5005
DATABASE_URL=postgresql://postgres:password@messaging-service-db:5432/messaging
```

## Frontend `.env` Files

The frontend folder contains multiple environment files depending on the deployment mode.

### `frontend/.env.production`

```ini
# User Service APIs
VITE_API_BASE_URL_ACCOUNTS=http://localhost:8081/accounts
VITE_API_BASE_URL_PROFILES=http://localhost:8081/profiles

# Post Service APIs
VITE_API_BASE_URL_POSTS=http://localhost:8082/posts
VITE_API_BASE_URL_COMMENTS=http://localhost:8082/comments

# Authentication Service APIs
VITE_API_BASE_URL_AUTH=http://localhost:5001/user
```

### `frontend/.env.development`

```ini
# User Service APIs
VITE_API_BASE_URL_ACCOUNTS=http://localhost:8081/accounts
VITE_API_BASE_URL_PROFILES=http://localhost:8081/profiles

# Post Service APIs
VITE_API_BASE_URL_POSTS=http://localhost:8082/posts
VITE_API_BASE_URL_COMMENTS=http://localhost:8082/comments

# Authentication Service APIs
VITE_API_BASE_URL_AUTH=http://localhost:5001/user
```

## Setting Up the Environment

1. **Clone the repository:**

   ```sh
   git clone <repository-url>
   cd <project-folder>
   ```

2. **Create the `.env` files** as described above if they are not present.

3. **Ensure Docker is installed** and running on your machine.

4. **Start the services using Docker Compose:**

- To start the services without Locust, run the following command:

  ```sh
  docker compose -f docker-compose.yml up
  ```

  This will start only the services without the locust container.

- To start all services, including Locust, run the following command:

  ```sh
  docker compose up
  ```

  This will start all services, including the locust container for load testing.

5. **Access the frontend** at `http://localhost:3000`.

## Troubleshooting

- If services fail to connect to the database, ensure that Docker containers are running correctly using:

  ```sh
  docker ps
  ```

- If ports are already in use, change them in the root `.env` file and update corresponding service configurations.

With these steps, you should have your project up and running. Happy coding!

#!/bin/sh

echo "Waiting for the database to be ready..."

# Wait until the database is available
until nc -z -v -w30 authentication-service-db 5432; do
  echo "Waiting for database..."
  sleep 5
done

echo "Database is ready!"

# Run migrations
echo "Running database migrations..."
flask db upgrade

# Start the application
echo "Starting Flask app..."
exec flask run --host=0.0.0.0 --port=5001

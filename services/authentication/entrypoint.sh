#!/bin/bash
echo "Waiting for the database to be ready..."
while ! nc -z $DB_HOST $DB_PORT; do
  sleep 1
done
echo "Database is ready!"

# Run migrations only if necessary
echo "Running database migrations..."
flask db upgrade || echo "Migrations are already applied."

echo "Starting Flask app..."
exec flask run --host=0.0.0.0 --port=5001

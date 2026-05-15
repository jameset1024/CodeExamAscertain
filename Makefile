COUNT ?= 30

start:
	docker compose --env-file backend/.env up --build -d

stop:
	docker compose down

migrate:
	docker compose exec backend alembic upgrade head

seed:
	docker compose exec backend python manage.py --count $(COUNT)

init: start migrate seed

logs:
	docker compose logs -f frontend backend

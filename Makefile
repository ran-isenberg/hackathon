.PHONY: dev format format-fix lint deps build unit e2e deploy destroy watch pr url inject clear
PYTHON := ".venv/bin/python3"
PY_VERSION := 3.13
# Lambda and AgentCore both run on arm64. Wheels are fetched for that platform, so no Docker is needed.
PLATFORM := aarch64-manylinux2014
OUTPUTS := .build/outputs.json
FILE ?= tests/e2e/history/demo.json

.ONESHELL:  # run all commands in a single shell, ensuring it runs within a local virtual env

dev:
	uv sync
	npm install

format:
	uv run ruff check . --fix

format-fix:
	uv run ruff format .

lint: format format-fix

deps:
	mkdir -p .build
	uv export --no-dev --no-group agent --no-emit-project --no-hashes --no-color --format=requirements-txt > .build/lambda_requirements.txt
	uv export --only-group agent --no-emit-project --no-hashes --no-color --format=requirements-txt > .build/agent_requirements.txt

build: deps
	rm -rf .build/lambdas .build/common_layer .build/agent
	mkdir -p .build/lambdas ; cp -r service .build/lambdas ; cp -r web .build/lambdas/service/web
	uv pip install -q -r .build/lambda_requirements.txt --target .build/common_layer/python --python-platform $(PLATFORM) --python-version $(PY_VERSION) --only-binary :all:
	uv pip install -q -r .build/agent_requirements.txt --target .build/agent --python-platform $(PLATFORM) --python-version $(PY_VERSION) --only-binary :all:
	cp -r service/agent/. .build/agent/

unit:
	uv run pytest tests/unit -q

deploy: build
	npx cdk deploy --app="${PYTHON} ${PWD}/app.py" --require-approval=never --outputs-file $(OUTPUTS)

e2e:
	uv run pytest tests/e2e -q

destroy:
	npx cdk destroy --app="${PYTHON} ${PWD}/app.py" --force

watch:
	npx cdk watch --app="${PYTHON} ${PWD}/app.py"

url:
	@cat $(OUTPUTS)

# Send a watch history JSON through the API: make inject [FILE=...] [DEVICE=...]
inject:
	uv run python -m tests.e2e.inject $(FILE) $(DEVICE)

# Delete history from the table: make clear DEVICE=<device_id>, or make clear ALL=1
clear:
	uv run python -m tests.e2e.clear $(if $(ALL),--all,$(DEVICE))

# Hackathon gate: run before every merge to main
pr: lint unit deploy e2e

import os

os.environ.setdefault('POWERTOOLS_TRACE_DISABLED', '1')
os.environ.setdefault('POWERTOOLS_SERVICE_NAME', 'firestarter')
os.environ.setdefault('TABLE_NAME', 'unit-test-table')
os.environ.setdefault('MODEL_ID', 'unit-test-model')
os.environ.setdefault('BEDROCK_SECRET_ARN', 'arn:aws:secretsmanager:us-east-1:000000000000:secret:unit-test-AbCdEf')
os.environ.setdefault('AWS_DEFAULT_REGION', 'us-east-1')

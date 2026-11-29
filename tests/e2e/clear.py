"""Delete watch history straight from the table. A dev tool, not part of the API.

make clear DEVICE=firestick-demo-03    # one device
make clear ALL=1                       # every device
"""

import sys

import boto3
from boto3.dynamodb.conditions import Key

from tests.e2e.client import output


def main(arg: str) -> None:
    table = boto3.resource('dynamodb', region_name='us-east-1').Table(output('TableName'))
    if arg == '--all':
        kwargs, what = {}, 'all devices'
        read = table.scan
    else:
        kwargs, what = {'KeyConditionExpression': Key('device_id').eq(arg)}, arg
        read = table.query
    kwargs['ProjectionExpression'] = 'device_id, sk'
    deleted = 0
    with table.batch_writer() as batch:
        while True:
            page = read(**kwargs)
            for item in page['Items']:
                batch.delete_item(Key={'device_id': item['device_id'], 'sk': item['sk']})
                deleted += 1
            if 'LastEvaluatedKey' not in page:
                break
            kwargs['ExclusiveStartKey'] = page['LastEvaluatedKey']
    print(f'Deleted {deleted} events for {what}.')


if __name__ == '__main__':
    if len(sys.argv) < 2 or not sys.argv[1]:
        sys.exit('Usage: make clear DEVICE=<device_id>  or  make clear ALL=1')
    main(sys.argv[1])

#!/bin/sh
# wait-for.sh
# Wait for a TCP host/port to become available.
# Usage: ./wait-for.sh host:port -- command args

set -e

HOSTPORT=$1
shift

if [ -z "$HOSTPORT" ]; then
  echo "Usage: $0 host:port -- command"
  exit 1
fi

HOST=$(echo $HOSTPORT | cut -d: -f1)
PORT=$(echo $HOSTPORT | cut -d: -f2)

echo "Waiting for $HOST:$PORT..."

until nc -z $HOST $PORT; do
  >&2 echo "Waiting for $HOST:$PORT - sleeping 1s"
  sleep 1
done

>&2 echo "$HOST:$PORT is available - executing command"
exec "$@"

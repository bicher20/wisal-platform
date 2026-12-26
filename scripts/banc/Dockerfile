# Banc de test Linux de Wisal : tout ce que la CI utilise, dans un conteneur jetable (jamais en production).
# Même famille que les machines GitHub (Ubuntu 24.04). PostgreSQL 16 + PostGIS viennent d'Ubuntu : l'image postgis/postgis de la
# production n'existe qu'en amd64, lente et peu fiable en émulation sur un Mac Apple Silicon.
FROM node:22-bookworm-slim@sha256:c88745c2d38bc82ba20d2bdfdb18423b1d2b8968dbcfc6dbae140044ed14b31e AS node

FROM ubuntu:24.04@sha256:541f4bc68ba6724c7bbf055e3f8e9fd1be134f690a5521a22e7904249ed82f09 AS banc
LABEL ma.wisal.test=1
RUN apt-get update -q && DEBIAN_FRONTEND=noninteractive apt-get install -y -q --no-install-recommends \
    ca-certificates curl git jq mawk shellcheck python3-yaml ffmpeg qpdf poppler-utils procps redis-server \
    postgresql-16 postgresql-16-postgis-3 libatomic1 bzip2 openssl && rm -rf /var/lib/apt/lists/*
COPY --from=node /usr/local/bin/node /usr/local/bin/node
COPY --from=node /usr/local/lib/node_modules /usr/local/lib/node_modules
RUN ln -s ../lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm && ln -s ../lib/node_modules/npm/bin/npx-cli.js /usr/local/bin/npx
# Versions de la CI de l'API ; empreintes lues dans la publication officielle
RUN set -eu; a=$(dpkg --print-architecture); mkdir -p /opt/fga; cd /tmp; \
  for x in "openfga openfga 1.18.1" "cli fga 0.7.13"; do set -- $x; f="$2_$3_linux_$a.tar.gz"; b="https://github.com/openfga/$1/releases/download/v$3"; \
    curl -fsSLO "$b/$f"; curl -fsSL "$b/checksums.txt" | grep " $f\$" | sha256sum -c -; tar -xzf "$f" -C /opt/fga "$2"; rm "$f"; done
ENV PATH=/opt/fga:/usr/lib/postgresql/16/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin \
    OPENFGA_BIN=/opt/fga/openfga TEST_DATABASE_URL=postgresql://postgres@127.0.0.1:5432/wisal_test
COPY demarrer.sh /demarrer.sh
ENTRYPOINT ["bash", "/demarrer.sh"]

# Avec Chromium, pour les parcours et les écrans
FROM banc AS chrome
ARG PLAYWRIGHT=1.61.1
RUN npx --yes playwright@$PLAYWRIGHT install --with-deps chromium && ln -s $(find /root/.cache/ms-playwright -type f -name chrome | head -1) /usr/local/bin/chromium && chromium --version
ENV CHROME_PATH=/usr/local/bin/chromium

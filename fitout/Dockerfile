FROM node:22-alpine

WORKDIR /app
COPY --chown=node:node server.js index.html app.js styles.css sw.js manifest.webmanifest ./
COPY --chown=node:node assets ./assets
RUN mkdir -p /app/.fitout-private && chown -R node:node /app

ENV HOST=0.0.0.0
ENV PORT=10000
VOLUME ["/app/.fitout-private"]
EXPOSE 10000
USER node
CMD ["node", "server.js"]


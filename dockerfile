FROM node:alpine

WORKDIR /usr/src/app

ENV API_URL=http://localhost:8000

COPY . /usr/src/app

RUN npm install -g @angular/cli
RUN npm install

CMD sh -c "echo \"export const apiUrl = '${API_URL}';\" > /usr/src/app/src/app/services/apiUrl.ts && ng serve --host 0.0.0.0"
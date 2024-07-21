import fs from 'fs';
import dotenv from 'dotenv';

const routeNameFileName = `${__dirname}/route-names.d.ts`;
const ziggyConfigFileName = 'ziggy-config.json';

interface BackendRoute {
    uri: string;
    methods: string[];
}

interface BackendResponse {
    url: string;
    port: number;
    defaults: Record<string, unknown>;
    routes: Record<string, BackendRoute>;
}

dotenv.config({ path: '.env.local' });

fetch(`${process.env.BACKEND_URL}/api/ziggy`)
  .then((response) => {
    if (response.ok) {
      return response.json();
    }
    throw new Error('Request failed');
  })
  .then((data: { data: BackendResponse }) => {
    const routes = Object.keys(data.data.routes);
    const routerNames = routes.map((routeName: string) => `'${routeName}'`).join('\n  | ');
    const routeFileContent = `export type RouterName =\n  ${routerNames};\n`;

    fs.writeFile(routeNameFileName, routeFileContent, (err) => {
      if (err) {
        console.error('Something went wrong', err);
      } else {
        console.log('Successfully created!');
      }
    });

    const ziggyFileContent = JSON.stringify(data.data);

    fs.writeFile(ziggyConfigFileName, ziggyFileContent, (err) => {
      if (err) {
        console.error('Something went wrong', err);
      } else {
        console.log('Successfully created!');
      }
    });
  })
  .catch((error) => {
    console.error('Error:', error);
  });

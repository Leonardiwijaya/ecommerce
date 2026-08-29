import fs from 'fs';
import path from 'path';
import YAML from 'yaml';

const docsPath = path.resolve('src/docs');

const yamlFiles = fs.readdirSync(docsPath)
    .filter(file => file.endsWith('.yaml'));

const docs = yamlFiles.map(file => {
    const filePath = path.join(docsPath, file);

    return YAML.parse(
        fs.readFileSync(filePath, 'utf8')
    );
});

const paths = {};
const schemas = {};

for (const doc of docs) {
    Object.assign(paths, doc.paths || {});
    Object.assign(schemas, doc.components?.schemas || {});
}

export const swaggerSpec = {
    openapi: '3.0.0',

    info: {
        title: 'E-Commerce API',
        version: '1.0.0',
        description: 'REST API for E-Commerce application',
    },

    servers: [
        {
            url: 'http://localhost:3000',
        },
    ],

    paths,

    components: {
        schemas,

        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
            },
        },
    },
};
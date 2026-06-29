export const logger = (req, res, next) => {

    // console.log('========================');
    // console.log(`[${new Date().toISOString()}] `);
    // console.log('========================');
    const start = Date.now();
    console.log(`Request dimulai: ${req.method} ${req.originalUrl}`);

    next();

    const duration = Date.now() - start;
    console.log(`Request selesai: ${res.statusCode}`);
    console.log(`Duration: ${duration}ms`);

};
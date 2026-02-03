const express = require('express');
const path = require('path');
const cors = require('cors');
const nunjucks = require('nunjucks');

const app = express();
const PORT = process.env.PORT || 3000;

function componentInventory (app) {
    // TODO: only enable this whole section in development mode
    if (true) {
        const componentApiGlobals = {
            baseUri: `http://localhost:${PORT}`
        }
        const componentApiIndex = (req, res) => {
            const { id } = req.params;
            const componentParams = req.query;

            const wantsJSONResponse = req.accepts(['html', 'json']) === 'json';
            if (wantsJSONResponse) {
                return res.status(200).json({
                    hello: "world"
                });
            }
            console.log({ wantsJSONResponse })
            res.render('index', { ...componentApiGlobals, id, componentParams });
        };
        const componentApi = (req, res) => {
            const { id } = req.params;
            const componentParams = req.query;
            res.render('component', { ...componentApiGlobals, id, componentParams });
        };
        // TODO: Name of the endpoint?
        app.get('/component-api', componentApiIndex);
        app.get('/component-api/:id', cors(), componentApi);

        // TODO: how would this work properly?
        app.use('/components', cors(), express.static(path.join(__dirname, 'components')));
    }
}

// Views
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'njk');
nunjucks.configure([
    path.join(__dirname, 'views'),
    path.join(__dirname, 'components')
], { autoescape: true, express: app });

componentInventory(app);

app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});

module.exports = app;

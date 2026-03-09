const fs = require('node:fs/promises')
const cds = require('@sap/cds')

cds.on('listening', async () => {
    await fs.writeFile('listening.txt', 'server started')
})

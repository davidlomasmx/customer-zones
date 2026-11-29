# Customer zones

Interactive map of where Zapatería La Barata customers come from (aggregated, groups of 5 or more), served with GitHub Pages.

The data file `datos.enc.json` is encrypted (PBKDF2-SHA256, 310,000 iterations + AES-256-GCM); the page asks for the password and decrypts it in the browser. To re-encrypt with a new password or new data:

    node cifrar.mjs path/to/datos.json datos.enc.json

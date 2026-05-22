<VirtualHost *:80>
    ServerName pokedex.local
    DocumentRoot /home/obraganca/Documentos/Projects/pokedex

    <Directory /home/obraganca/Documentos/Projects/pokedex>
        Options FollowSymLinks
        AllowOverride All
        Require all granted
    </Directory>

    ErrorLog ${APACHE_LOG_DIR}/pokedex_error.log
    CustomLog ${APACHE_LOG_DIR}/pokedex_access.log combined
</VirtualHost># PokeTEST

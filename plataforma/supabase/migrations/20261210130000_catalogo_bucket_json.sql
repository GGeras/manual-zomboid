-- Sandbox (10/12): o sandbox_modelos.py sobe malhas e metadados como JSON no bucket 'catalogo' (pasta modelos/).
-- O bucket só aceitava vídeo, imagem e áudio; sem isto o storage recusa com 400. Continua privado.
update storage.buckets
   set allowed_mime_types = array(select distinct unnest(allowed_mime_types || array['application/json']))
 where id = 'catalogo';

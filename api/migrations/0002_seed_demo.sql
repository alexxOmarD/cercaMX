-- demo_data: comercio de la demo ya activado y su catálogo (etiquetado). La cuenta CoDi se fija con PEY_BANK_ACCOUNT_ID.
INSERT INTO comercio (id, nombre, slug, zona, horario, estado_activacion, demo_data)
VALUES ('com_demo_lupita', 'Frutas y Verduras Doña Lupita', 'dona-lupita', 'Mercado de la colonia, CDMX', 'Lun–Dom 8:00–17:00', 'ACTIVO', 1);

INSERT INTO producto (id, comercio_id, nombre, precio_centavos, demo_data) VALUES
  ('prod_jitomate', 'com_demo_lupita', 'Jitomate (1 kg)', 3200, 1),
  ('prod_aguacate', 'com_demo_lupita', 'Aguacate (1 kg)', 8500, 1),
  ('prod_limon',    'com_demo_lupita', 'Limón (1 kg)',    3500, 1),
  ('prod_cebolla',  'com_demo_lupita', 'Cebolla (1 kg)',  2800, 1),
  ('prod_cilantro', 'com_demo_lupita', 'Cilantro (manojo)', 1000, 1);

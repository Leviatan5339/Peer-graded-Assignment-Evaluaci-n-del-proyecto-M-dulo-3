// API Express: GET /api/destinos?q=texto  -> filtra por nombre, descripcion o categoria
const express = require('express')
const app = express()
const PUERTO = process.env.PORT || 3000

const destinos = [
  { id: 101, nombre: 'Uxmal', descripcion: 'Ciudad maya con la Piramide del Adivino.', categoria: 'Cultura' },
  { id: 102, nombre: 'Chichen Itza', descripcion: 'Maravilla del mundo moderno en Yucatan.', categoria: 'Cultura' },
  { id: 103, nombre: 'Celestun', descripcion: 'Reserva de la biosfera famosa por sus flamencos.', categoria: 'Naturaleza' },
  { id: 104, nombre: 'Izamal', descripcion: 'La ciudad amarilla y su convento franciscano.', categoria: 'Cultura' },
  { id: 105, nombre: 'Valladolid', descripcion: 'Ciudad colonial cerca de cenotes.', categoria: 'Cultura' },
  { id: 106, nombre: 'Progreso', descripcion: 'Puerto con malecon y playa.', categoria: 'Playa' },
  { id: 107, nombre: 'Rio Lagartos', descripcion: 'Flamencos y salinas rosadas.', categoria: 'Naturaleza' },
  { id: 108, nombre: 'Cenote Ik Kil', descripcion: 'Cenote abierto con lianas y agua cristalina.', categoria: 'Naturaleza' },
  { id: 109, nombre: 'Merida', descripcion: 'Capital de Yucatan, gastronomia y Paseo de Montejo.', categoria: 'Gastronomia' },
  { id: 110, nombre: 'Tulum', descripcion: 'Ruinas frente al mar Caribe.', categoria: 'Playa' },
  { id: 111, nombre: 'Bacalar', descripcion: 'Laguna de los siete colores.', categoria: 'Naturaleza' },
  { id: 112, nombre: 'Campeche', descripcion: 'Ciudad amurallada y patrimonio de la humanidad.', categoria: 'Cultura' },
]

// Quita acentos y pasa a minusculas para comparar
const normalizar = (t) => (t || '').toString().normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()

app.get('/api/ping', (req, res) => res.json({ ok: true }))

app.get('/api/destinos', (req, res) => {
  const q = normalizar(req.query.q)
  const resultado = q
    ? destinos.filter((d) => normalizar(d.nombre + ' ' + d.descripcion + ' ' + d.categoria).includes(q))
    : destinos
  console.log('GET /api/destinos?q=' + (req.query.q || '') + ' -> ' + resultado.length + ' resultado(s)')
  res.json(resultado)
})

app.listen(PUERTO, '0.0.0.0', () => {
  console.log('API lista en http://localhost:' + PUERTO + '/api/destinos?q=uxmal')
})
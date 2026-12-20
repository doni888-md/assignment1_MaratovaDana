const crypto = require('crypto');
const { readAll, writeAll } = require('./storage');
const { validateSong } = require('./validate');
const { HttpError, sendJson, parseBody } = require('./utils');

const BASE = '/api/songs';

function findIndexOrFail(items, id) {
  const index = items.findIndex((song) => song.id === id);
  if (index === -1) throw new HttpError(404, 'Song not found');
  return index;
}

function info(req, res) {
  sendJson(res, 200, {
    data: {
      fullName: 'Dana Maratova',
      group: 'SE-2533',
      variant: 7,
      resource: 'Songs',
      endpoints: [
        'GET /',
        `GET ${BASE}?artist=<value>`,
        `GET ${BASE}/:id`,
        `POST ${BASE}`,
        `PUT ${BASE}/:id`,
        `PATCH ${BASE}/:id`,
        `DELETE ${BASE}/:id`,
      ],
    },
  });
}

async function list(req, res, { query }) {
  let items = await readAll();
  const artist = query.get('artist');
  if (artist !== null) {
    items = items.filter((song) => song.artist.toLowerCase() === artist.toLowerCase());
  }
  sendJson(res, 200, { count: items.length, data: items });
}

async function getOne(req, res, { params }) {
  const items = await readAll();
  const index = findIndexOrFail(items, params.id);
  sendJson(res, 200, { data: items[index] });
}

async function create(req, res) {
  const body = await parseBody(req);
  const { errors, data } = validateSong(body);
  if (errors.length) throw new HttpError(400, 'Validation failed', errors);

  const now = new Date().toISOString();
  const song = { id: crypto.randomUUID(), ...data, createdAt: now, updatedAt: now };
  const items = await readAll();
  items.push(song);
  await writeAll(items);
  sendJson(res, 201, { data: song }, { Location: `${BASE}/${song.id}` });
}

async function replace(req, res, { params }) {
  const items = await readAll();
  const index = findIndexOrFail(items, params.id); // сначала 404
  const body = await parseBody(req); // потом 400
  const { errors, data } = validateSong(body);
  if (errors.length) throw new HttpError(400, 'Validation failed', errors);

  const old = items[index];
  items[index] = {
    id: old.id,
    ...data,
    createdAt: old.createdAt,
    updatedAt: new Date().toISOString(),
  };
  await writeAll(items);
  sendJson(res, 200, { data: items[index] });
}

async function update(req, res, { params }) {
  const items = await readAll();
  const index = findIndexOrFail(items, params.id);
  const body = await parseBody(req);
  const { errors, data } = validateSong(body, true);
  if (errors.length) throw new HttpError(400, 'Validation failed', errors);

  items[index] = { ...items[index], ...data, updatedAt: new Date().toISOString() };
  await writeAll(items);
  sendJson(res, 200, { data: items[index] });
}

async function remove(req, res, { params }) {
  const items = await readAll();
  const index = findIndexOrFail(items, params.id);
  items.splice(index, 1);
  await writeAll(items);
  res.writeHead(204);
  res.end();
}

module.exports = { info, list, getOne, create, replace, update, remove };
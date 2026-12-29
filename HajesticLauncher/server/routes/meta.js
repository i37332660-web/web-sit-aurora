/** `meta/servers` — the masterlist the launcher polls every two minutes. */
import { Router } from 'express'
import { read } from '../lib/store.js'

export const router = Router()

const SEED = {
  servers: [
    {
      id: 1,
      benefitId: 'majestic-1',
      name: 'Majestic RP · Server 1',
      ip: '127.0.0.1:7777',
      region: 'ru',
      country: 'RU',
      branch: 'release',
      players: 1240,
      queuedPlayers: 0,
      status: true,
      techWorks: false,
      isTest: false,
      forBeginnersLauncher: true,
      extras: { project: 'majestic', showInLauncher: true, advantages: { seasonPassMultiplier: 2 } }
    },
    {
      id: 2,
      benefitId: 'majestic-2',
      name: 'Majestic RP · Server 2',
      ip: '127.0.0.1:7778',
      region: 'ru',
      country: 'RU',
      branch: 'release',
      players: 980,
      queuedPlayers: 12,
      status: true,
      techWorks: false,
      isTest: false,
      extras: { project: 'majestic', showInLauncher: true }
    },
    {
      id: 3,
      benefitId: 'majestic-eu',
      name: 'Majestic RP · Europe',
      ip: '127.0.0.1:7779',
      region: 'eu',
      country: 'DE',
      branch: 'release',
      players: 310,
      queuedPlayers: 0,
      status: true,
      techWorks: false,
      isTest: false,
      extras: { project: 'majestic', showInLauncher: true }
    },
    {
      id: 4,
      benefitId: 'ro-1',
      name: 'Россия Онлайн · Сервер 1',
      ip: '127.0.0.1:7780',
      region: 'ru',
      country: 'RU',
      branch: 'release',
      players: 420,
      queuedPlayers: 0,
      status: true,
      techWorks: false,
      isTest: false,
      extras: { project: 'ro', showInLauncher: true }
    },
    {
      id: 99,
      benefitId: 'majestic-test',
      name: 'Majestic RP · Test',
      ip: '127.0.0.1:7999',
      region: 'test',
      country: 'RU',
      branch: 'rc',
      players: 4,
      queuedPlayers: 0,
      status: true,
      techWorks: false,
      isTest: true,
      extras: { project: 'majestic', showInLauncher: true }
    }
  ]
}

router.get('/servers', (req, res) => {
  const { servers } = read('servers', SEED)
  const { region, project } = req.query
  const filtered = servers.filter((s) => {
    if (region && s.region !== region) return false
    if (project && (s.extras?.project ?? 'majestic') !== normalizeProject(project)) return false
    return true
  })
  // `MasterlistService` reads `response.value.result.servers`
  res.json({ result: { servers: filtered } })
})

function normalizeProject(value) {
  return value === 'russiaonline' ? 'ro' : String(value)
}

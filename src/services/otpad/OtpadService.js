import { otpad } from './OtpadPodaci'

// 1/4 Read od CRUD
async function get() {
    return { data: [...otpad] }
}

async function getBySifra(sifra) {
    return { data: otpad.find(o => o.sifra === parseInt(sifra)) }
}

// 2/4 Create od CRUD
async function dodaj(zapis) {
    if (otpad.length === 0) {
        zapis.sifra = 1
    } else {
        zapis.sifra = otpad[otpad.length - 1].sifra + 1
    }
    otpad.push(zapis)
}

// 3/4 Update od CRUD
async function promjeni(sifra, zapis) {
    const index = nadiIndex(sifra)
    otpad[index] = { ...otpad[index], ...zapis }
}

function nadiIndex(sifra) {
    return otpad.findIndex(o => o.sifra === parseInt(sifra))
}

// 4/4 Delete od CRUD
async function obrisi(sifra) {
    const index = nadiIndex(sifra)
    otpad.splice(index, 1)
}

export default {
    get,
    getBySifra,
    dodaj,
    promjeni,
    obrisi
}

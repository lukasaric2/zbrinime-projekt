import { useEffect, useState } from 'react'
import OtpadService from '../../services/otpad/OtpadService'
import { useNavigate } from 'react-router-dom'
import { RouteNames } from '../../constants'
import { FaLeaf, FaExclamationTriangle, FaEdit, FaTrashAlt, FaPlus } from 'react-icons/fa'
import KategorijaBadge from '../../components/KategorijaBadge'

export default function OtpadPregled() {

    const navigate = useNavigate()
    const [otpad, setOtpad] = useState([])

    useEffect(() => {
        ucitajOtpad()
    }, [])

    async function ucitajOtpad() {
        await OtpadService.get().then((odgovor) => {
            setOtpad(odgovor.data)
        })
    }

    async function obrisi(sifra) {
        if (!confirm('Sigurno obrisati zapis?')) {
            return
        }
        await OtpadService.obrisi(sifra)
        ucitajOtpad()
    }

    return (
        <>
            <button
                className="btn-eko-dodaj"
                onClick={() => navigate(RouteNames.OTPAD_NOVI)}
            >
                <FaPlus size={14} /> Dodaj novi zapis
            </button>

            <div style={{ overflowX: 'auto' }}>
                <table className="eko-tablica">
                    <thead>
                        <tr>
                            <th>Naziv</th>
                            <th>Kategorija</th>
                            <th>Lokacija</th>
                            <th>Količina (kg)</th>
                            <th>Predavatelj</th>
                            <th>Ref. broj</th>
                            <th>Datum</th>
                            <th>Zbrinuto</th>
                            <th>Akcija</th>
                        </tr>
                    </thead>
                    <tbody>
                        {otpad && otpad.map((zapis) => (
                            <tr key={zapis.sifra}>
                                <td>{zapis.naziv}</td>
                                <td>
                                    <KategorijaBadge kategorija={zapis.kategorija} />
                                </td>
                                <td>{zapis.lokacija}</td>
                                <td style={{ textAlign: 'right' }}>{zapis.kolicina.toLocaleString('hr-HR')}</td>
                                <td>{zapis.predavatelj}</td>
                                <td style={{ fontFamily: 'Courier New, monospace', fontSize: '0.82rem' }}>{zapis.referentni}</td>
                                <td>{zapis.datumOdlaganja}</td>
                                <td style={{ textAlign: 'center' }}>
                                    {zapis.zbrinuto
                                        ? <FaLeaf size={22} color="#52b788" title="Zbrinuto" />
                                        : <FaExclamationTriangle size={22} color="#f4a261" title="Nije zbrinuto" />
                                    }
                                </td>
                                <td style={{ whiteSpace: 'nowrap' }}>
                                    <button
                                        className="btn-eko-promjeni"
                                        onClick={() => navigate(`/otpad/${zapis.sifra}`)}
                                    >
                                        <FaEdit size={13} /> Promjeni
                                    </button>
                                    <button
                                        className="btn-eko-obrisi"
                                        onClick={() => obrisi(zapis.sifra)}
                                    >
                                        <FaTrashAlt size={13} /> Obriši
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}

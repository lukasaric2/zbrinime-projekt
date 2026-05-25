import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import OtpadService from '../../services/otpad/OtpadService'
import { Form, Row, Col, Button } from 'react-bootstrap'
import { RouteNames, KATEGORIJE, LOKACIJE } from '../../constants'

export default function OtpadPromjena() {

    const navigate = useNavigate()
    const params = useParams()
    const [zapis, setZapis] = useState({})
    const [zbrinuto, setZbrinuto] = useState(false)

    useEffect(() => {
        ucitajZapis()
    }, [])

    async function ucitajZapis() {
        await OtpadService.getBySifra(params.sifra).then((odgovor) => {
            setZapis(odgovor.data)
            setZbrinuto(odgovor.data.zbrinuto)
        })
    }

    async function promjeni(noviZapis) {
        await OtpadService.promjeni(params.sifra, noviZapis).then(() => {
            navigate(RouteNames.OTPAD)
        })
    }

    function odradiSubmit(e) {
        e.preventDefault()
        const podaci = new FormData(e.target)
        promjeni({
            naziv: podaci.get('naziv'),
            kategorija: podaci.get('kategorija'),
            lokacija: podaci.get('lokacija'),
            kolicina: parseFloat(podaci.get('kolicina')),
            predavatelj: podaci.get('predavatelj'),
            referentni: podaci.get('referentni'),
            datumOdlaganja: podaci.get('datumOdlaganja'),
            zbrinuto: zbrinuto
        })
    }

    return (
        <div className="eko-forma" style={{ maxWidth: '720px', margin: '32px auto' }}>
            <h3>Promjena podataka zapisa</h3>
            <Form onSubmit={odradiSubmit}>
                <Row>
                    <Col md={8}>
                        <Form.Group controlId="naziv" className="mb-3">
                            <Form.Label>Naziv otpada</Form.Label>
                            <Form.Control type="text" name="naziv" required
                                defaultValue={zapis.naziv} />
                        </Form.Group>
                    </Col>
                    <Col md={4}>
                        <Form.Group controlId="kolicina" className="mb-3">
                            <Form.Label>Količina (kg)</Form.Label>
                            <Form.Control type="number" name="kolicina" min="0" step="0.1" required
                                defaultValue={zapis.kolicina} />
                        </Form.Group>
                    </Col>
                </Row>

                <Form.Group controlId="kategorija" className="mb-3">
                    <Form.Label>Kategorija</Form.Label>
                    <Form.Select name="kategorija" required
                        value={zapis.kategorija || ''}
                        onChange={(e) => setZapis({ ...zapis, kategorija: e.target.value })}>
                        <option value="">-- Odaberi kategoriju --</option>
                        {KATEGORIJE.map((k) => (
                            <option key={k} value={k}>{k}</option>
                        ))}
                    </Form.Select>
                </Form.Group>

                <Form.Group controlId="lokacija" className="mb-3">
                    <Form.Label>Lokacija odlaganja</Form.Label>
                    <Form.Select name="lokacija" required
                        value={zapis.lokacija || ''}
                        onChange={(e) => setZapis({ ...zapis, lokacija: e.target.value })}>
                        <option value="">-- Odaberi lokaciju --</option>
                        {LOKACIJE.map((l) => (
                            <option key={l} value={l}>{l}</option>
                        ))}
                    </Form.Select>
                </Form.Group>

                <Row>
                    <Col md={6}>
                        <Form.Group controlId="predavatelj" className="mb-3">
                            <Form.Label>Predavatelj</Form.Label>
                            <Form.Control type="text" name="predavatelj" required
                                defaultValue={zapis.predavatelj} />
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group controlId="referentni" className="mb-3">
                            <Form.Label>Referentni broj</Form.Label>
                            <Form.Control type="text" name="referentni" required
                                defaultValue={zapis.referentni} />
                        </Form.Group>
                    </Col>
                </Row>

                <Form.Group controlId="datumOdlaganja" className="mb-3">
                    <Form.Label>Datum odlaganja</Form.Label>
                    <Form.Control type="date" name="datumOdlaganja" required
                        defaultValue={zapis.datumOdlaganja} />
                </Form.Group>

                <Form.Group controlId="zbrinuto" className="mb-4">
                    <Form.Check label="Zbrinuto" name="zbrinuto"
                        checked={zbrinuto}
                        onChange={(e) => setZbrinuto(e.target.checked)} />
                </Form.Group>

                <Row>
                    <Col>
                        <Link to={RouteNames.OTPAD} className="btn btn-danger">
                            Odustani
                        </Link>
                    </Col>
                    <Col className="text-end">
                        <Button type="submit" style={{ backgroundColor: '#40916c', borderColor: '#40916c' }}>
                            Spremi promjene
                        </Button>
                    </Col>
                </Row>
            </Form>
        </div>
    )
}

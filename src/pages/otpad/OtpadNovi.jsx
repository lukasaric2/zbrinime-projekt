import { Form, Row, Col, Button } from 'react-bootstrap'
import { RouteNames, KATEGORIJE, LOKACIJE } from '../../constants'
import { Link, useNavigate } from 'react-router-dom'
import OtpadService from '../../services/otpad/OtpadService'

export default function OtpadNovi() {

    const navigate = useNavigate()

    async function dodaj(zapis) {
        await OtpadService.dodaj(zapis).then(() => {
            navigate(RouteNames.OTPAD)
        })
    }

    function odradiSubmit(e) {
        e.preventDefault()
        const podaci = new FormData(e.target)
        dodaj({
            naziv: podaci.get('naziv'),
            kategorija: podaci.get('kategorija'),
            lokacija: podaci.get('lokacija'),
            kolicina: parseFloat(podaci.get('kolicina')),
            predavatelj: podaci.get('predavatelj'),
            referentni: podaci.get('referentni'),
            datumOdlaganja: podaci.get('datumOdlaganja'),
            zbrinuto: podaci.get('zbrinuto') === 'on'
        })
    }

    return (
        <div className="eko-forma" style={{ maxWidth: '720px', margin: '32px auto' }}>
            <h3>Unos novog zapisa</h3>
            <Form onSubmit={odradiSubmit}>
                <Row>
                    <Col md={8}>
                        <Form.Group controlId="naziv" className="mb-3">
                            <Form.Label>Naziv otpada</Form.Label>
                            <Form.Control type="text" name="naziv" required />
                        </Form.Group>
                    </Col>
                    <Col md={4}>
                        <Form.Group controlId="kolicina" className="mb-3">
                            <Form.Label>Količina (kg)</Form.Label>
                            <Form.Control type="number" name="kolicina" min="0" step="0.1" required />
                        </Form.Group>
                    </Col>
                </Row>

                <Form.Group controlId="kategorija" className="mb-3">
                    <Form.Label>Kategorija</Form.Label>
                    <Form.Select name="kategorija" required>
                        <option value="">-- Odaberi kategoriju --</option>
                        {KATEGORIJE.map((k) => (
                            <option key={k} value={k}>{k}</option>
                        ))}
                    </Form.Select>
                </Form.Group>

                <Form.Group controlId="lokacija" className="mb-3">
                    <Form.Label>Lokacija odlaganja</Form.Label>
                    <Form.Select name="lokacija" required>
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
                            <Form.Control type="text" name="predavatelj" required />
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group controlId="referentni" className="mb-3">
                            <Form.Label>Referentni broj</Form.Label>
                            <Form.Control type="text" name="referentni" placeholder="REF-2024-000" required />
                        </Form.Group>
                    </Col>
                </Row>

                <Form.Group controlId="datumOdlaganja" className="mb-3">
                    <Form.Label>Datum odlaganja</Form.Label>
                    <Form.Control type="date" name="datumOdlaganja" required />
                </Form.Group>

                <Form.Group controlId="zbrinuto" className="mb-4">
                    <Form.Check label="Zbrinuto" name="zbrinuto" />
                </Form.Group>

                <Row>
                    <Col>
                        <Link to={RouteNames.OTPAD} className="btn btn-danger">
                            Odustani
                        </Link>
                    </Col>
                    <Col className="text-end">
                        <Button type="submit" style={{ backgroundColor: '#40916c', borderColor: '#40916c' }}>
                            Dodaj zapis
                        </Button>
                    </Col>
                </Row>
            </Form>
        </div>
    )
}

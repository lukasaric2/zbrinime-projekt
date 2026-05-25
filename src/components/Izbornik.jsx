import { Container, Nav, Navbar, NavDropdown } from 'react-bootstrap'
import { IME_APLIKACIJE, RouteNames } from '../constants.js'
import { useNavigate } from 'react-router-dom'

export default function Izbornik() {

    const navigate = useNavigate()

    return (
        <Navbar expand="lg" style={{ backgroundColor: '#2d6a4f' }} variant="dark">
            <Container>
                <Navbar.Brand href="#" style={{ color: '#ffffff', fontFamily: 'Trebuchet MS, sans-serif', fontWeight: 700 }}>
                    🌱 {IME_APLIKACIJE}
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link
                            onClick={() => navigate(RouteNames.HOME)}
                            style={{ color: '#d8f3dc' }}
                        >Početna</Nav.Link>

                        <NavDropdown
                            title="Evidencija otpada"
                            id="otpad-dropdown"
                            menuVariant="dark"
                        >
                            <NavDropdown.Item
                                onClick={() => navigate(RouteNames.OTPAD)}
                            >Pregled evidencije</NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}

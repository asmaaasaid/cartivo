import { Navbar, Container, Nav } from "react-bootstrap"
import { NavLink } from "react-router-dom";
import styles from './styles.module.css';
import HeaderLefBar from "./HeaderLeftBar/HeaderLefBar";
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useAppSelector, useAppDispatch } from "@store/hooks";
import { authLogout } from "@store/auth/authSlice";
import { useEffect } from "react";
import { actGetWishlist } from "@store/wishlist/wishlistSlice";


const Header = () => {
  const dispatch = useAppDispatch();
  const {user, accessToken} = useAppSelector((state)=> state.auth);
  
  useEffect(()=>{
    // if (!accessToken || !user) {
    //   dispatch(wishlistCleanUp());
    //   return;
    // }

    dispatch(actGetWishlist("productIds"));
  }, [dispatch, accessToken])
  return (
    <header>
      {/* nav header */}
      <div className={styles.headerContainer}>
        <h1 className={styles.headerLogo}>cartivo</h1>
        <HeaderLefBar />
      </div>

      {/* navigation bar */}
      <Navbar
        expand="lg"
        className="py-3 rounded shadow"
        bg="dark"
        data-bs-theme="dark"
      >
        <Container fluid>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto text-capitalize">
              <Nav.Link as={NavLink} to="/">
                Home
              </Nav.Link>
              <Nav.Link as={NavLink} to="/shop" className="nav-link">
                shop
              </Nav.Link>
              <Nav.Link as={NavLink} to="/categories" className="nav-link">
                categories
              </Nav.Link>
              <Nav.Link as={NavLink} to="/about-us" className="nav-link">
                about us
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>

          <Nav>
            {!accessToken ? (
              <>
                <Nav.Link as={NavLink} to="/login" className="nav-link">
                  login
                </Nav.Link>
                <Nav.Link as={NavLink} to="/register" className="nav-link">
                  register
                </Nav.Link>
              </>
            ) : (
              <>
                <NavDropdown
                  title={`${user?.firstName} ${user?.lastName}`}
                  id="products-dropdown"
                >
                  <NavDropdown.Item as={NavLink} to="/profile" end>
                    profile
                  </NavDropdown.Item>
                  <NavDropdown.Item as={NavLink} to="profile/orders">
                    orders
                  </NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item
                    as={NavLink}
                    to="/"
                    onClick={() => dispatch(authLogout())}
                  >
                    logout
                  </NavDropdown.Item>
                </NavDropdown>
              </>
            )}
          </Nav>
        </Container>
      </Navbar>
    </header>
  );
}

export default Header
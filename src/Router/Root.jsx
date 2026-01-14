import React from 'react'
import Nav from '../Components/Shared/Navbar/Nav'
import Foot from '../Components/Shared/Footer/Foot'
import { Outlet } from 'react-router'
import Heading from '../Components/Shared/Headvar/Heading'
import MarqueText from '../Components/Marquee/MarqueText'
import Container from '../Container/Container'

function Root() {
  return (
    <>
    <Container>

    <Heading/>
    <MarqueText/>
    <Nav/>
    <Outlet/>
    <Foot/>
    </Container>
    </>
  )
}

export default Root
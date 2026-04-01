import React from 'react'
import ClientGrid from '../components/ClientGrid'
import PageSection from '../components/PageBanner'
import Client from '../assets/banner/Client.webp'
function Clients() {
  return (
    <>
    <PageSection
        title="Client"
        backgroundImage={Client}
        paths={[
          { label: 'Client', link: '' }
        ]}
      />
      <ClientGrid/>
    </>
  )
}

export default Clients

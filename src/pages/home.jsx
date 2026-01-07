import React from 'react'
import FirstHeader from '../components/firstHeader'
import Header from '../components/header'
import Infoproducts from '../components/Infoproducts'
import ProductCarousel from '../components/ProductCarousel'
import LogoSection from '../components/logoSection'
import ResourceLibrary from '../components/ResourceLibrary'
import { FeatherIcon } from 'lucide-react'
import FeatureGrid from '../components/FeatureGrid'

export default function Home() {
  return (
    <div>
      <FirstHeader/>
      <Header/>
      <Infoproducts/>
      <ProductCarousel/>
      <LogoSection/>
      <FeatureGrid/>
    </div>
  )
}

import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import Mostarda from '@core/domain/entities/Mostarda.ts'
import { DomainError } from '@errors/DomainError.ts'
import testTypesIvalid from './typesInvalid.ts'
import propertiesNotExist from './propertiesNotExist.ts'
import propertiesValueOutScope from './propertiesValueOutScope.ts'
import propertiesValueBeyondLimit from './propertiesValueBeyondLimit.ts'
import methodsEAT from './methodsEAT.ts'
import methodsSLEEP from './methodsSLEEP.ts'
import methodsPLAY from './methodsPLAY.ts'

describe('entity: Mostarda', () => {
  type PetConfig = {
    myName: string
    width: number
    height: number
    state: string
    happiness: number
    satiety: number
    energy: number
  }

  const pet_valid: PetConfig = {
    myName: 'tom',
    width: 64,
    height: 64,
    state: 'awake',
    happiness: 50,
    satiety: 50,
    energy: 50
  }

  it('case valid', () => {
    const pet = new Mostarda(pet_valid)
  })

  describe('cases invalid', () => {
    describe('properties not exist', () => {
      propertiesNotExist(pet_valid)
    })
    
    describe('property out scope',()=>{
      it('property out scope',()=>{
        assert.throws(()=>{
          new Mostarda({...pet_valid, pet: 'rabbit'})
        })
      })
    })

    describe('types invalid', () => {
      testTypesIvalid(pet_valid)
    })

    describe('value of properties out scope',()=>{
      propertiesValueOutScope(pet_valid)
    })
    
    describe('value of properties beyond limits',()=>{
      propertiesValueBeyondLimit(pet_valid)
    })
  })

  describe('methods', () => {
    methodsEAT(pet_valid)
    methodsSLEEP(pet_valid)
    methodsPLAY(pet_valid)
  })
})

import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import Mostarda from '@core/domain/entities/Mostarda.ts'
import { DomainError } from '@errors/DomainError.ts'

export default function propertiesValueBeyondLimits(pet_valid: any): void {
  it('property happiness value beyond limit, down 0',()=>{
    assert.throws(()=>{
      new Mostarda({...pet_valid, happiness: -110})
    },(err: any)=>{
      assert.equal(err.name, 'DomainError')
      assert.equal(err.message, 'valor do happiness além dos limites')
      return true
    })
  })
  
  it('property happiness value beyond limit, up 100',()=>{
    assert.throws(()=>{
      new Mostarda({...pet_valid, happiness: 110})
    },(err: any)=>{
      assert.equal(err.name, 'DomainError')
      assert.equal(err.message, 'valor do happiness além dos limites')
      return true
    })
  })
  
  it('property satiety value beyond limit, down 0',()=>{
    assert.throws(()=>{
      new Mostarda({...pet_valid, satiety: -110})
    },(err: any)=>{
      assert.equal(err.name, 'DomainError')
      assert.equal(err.message, 'valor do satiety além dos limites')
      return true
    })
  })
  
  it('property satiety value beyond limit, up 100',()=>{
    assert.throws(()=>{
      new Mostarda({...pet_valid, satiety: -110})
    },(err: any)=>{
      assert.equal(err.name, 'DomainError')
      assert.equal(err.message, 'valor do satiety além dos limites')
      return true
    })
  })
  
  it('property energy value beyond limit, down 0',()=>{
    assert.throws(()=>{
      new Mostarda({...pet_valid, energy: -110})
    },(err: any)=>{
      assert.equal(err.name, 'DomainError')
      assert.equal(err.message, 'valor do energy além dos limites')
      return true
    })
  })
  
  it('property energy value beyond limit, up 100',()=>{
    assert.throws(()=>{
      new Mostarda({...pet_valid, energy: 110})
    },(err: any)=>{
      assert.equal(err.name, 'DomainError')
      assert.equal(err.message, 'valor do energy além dos limites')
      return true
    })
  })
}
import { useEffect, useState } from "react"

type ValidationItem = {
    state: any,
    validators: Validator[],
    active?: boolean
}

type ValidationReturn<T extends Record<string, ValidationItem>> = {
    [K in keyof T]: { hasError: boolean, error: string | null }
}

export function useValidation<T extends Record<string, ValidationItem>>(validations: T): [ValidationReturn<T>, validate: () => boolean, reset: () => void] {
    const obj: any = {}
    const [touched, setTouched] = useState(false)
    
    for (const k in validations) {
        obj[k] = { hasError: false, error: null }
    }
    
    const [val, setVal] = useState<ValidationReturn<T>>(obj)
    
    useEffect(() => {
        if (!touched) return
        
        validate()
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [validations, touched])
    
    function validate() {
        if (!touched) {
            setTouched(true)
        }
        
        const newVal = { ...val }
        let hasAnyChange = false
        let hasAnyError = false
        
        for (const k in validations) {
            let error = false
            
            if (validations[k].active ?? true) {
                let hasError = false
                
                for (const validator of validations[k].validators) {
                    const res = validator.validate(validations[k].state)
                    
                    if (res !== newVal[k].error) {
                        hasAnyChange = true
                    }
                    
                    if (res) {
                        if (!hasError) {
                            newVal[k].error = res
                            newVal[k].hasError = true
                            error = true
                            hasAnyError = true
                            hasError = true
                        }
                    }
                }
            }
            else {
                if (newVal[k].error) {
                    hasAnyChange = true
                }
            }
            
            if (!error) {
                newVal[k].error = null
                newVal[k].hasError = false
            }
        }
        
        if (hasAnyChange) {
            setVal(newVal)
        }
        
        return !hasAnyError
    }
    
    function reset() {
        setTouched(false)
        
        const newVal = { ...val }
        
        for (const k in validations) {
            newVal[k].hasError = false
            newVal[k].error = null
        }
        
        setVal(newVal)
    }
    
    return [val, validate, reset]
}

export type Validator<T = any> = {
    validate: (value: T) => string | null
}

export function required(allowZero = true): Validator {
    const message = 'Harus diisi'
    
    return {
        validate(value) {
            if (value === null || value === undefined) return message
            if (typeof value === 'string' && value.length === 0) return message
            if (Array.isArray(value) && value.length === 0) return message
            if (!allowZero && typeof value === 'number' && value === 0) return message
            
            return null
        },
    }
}

export function minLength(length: number): Validator {
    const message = `Minimal ${length} karakter`
    
    return {
        validate(value) {
            if (value === null || value === undefined) return message
            if (typeof value === 'string' && value.length < length) return message
            if (Array.isArray(value) && value.length < length) return message
            
            return null
        },
    }
}

export function regex(regex: RegExp, errMsg?: string): Validator {
    const message = errMsg ?? `Harus sesuai pattern ${regex}`
    
    return {
        validate(value) {
            if (value === null || value === undefined) return message
            if (!regex.test(value.toString())) return message
            
            return null
        },
    }
}

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"|,.<>\/?~`])(?!.*\s).{12,30}$/;

export function password(): Validator {
    const message = 'Password harus berisi 1 huruf kecil, 1 huruf besar, 1 simbol/karakter spesial, 1 angka, panjang minimal 12 karakter'
    
    return {
        validate(value) {
            if (value === null || value === undefined) return message
            if (!passwordRegex.test(value.toString())) return message
            
            return null
        },
    }
}

export function mustBeSameAs(value: any, message: string): Validator {
    return {
        validate(newValue) {
            if (value !== newValue) return message
            
            return null
        },
    }
}
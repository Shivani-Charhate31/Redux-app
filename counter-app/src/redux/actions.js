//define action type

export const INCREMENT = 'INCREMENT'
export const DECREMENT = 'DECREMENT'
export const RESET = 'RESET'

// action creator which returns the action type {} 

export const increase = () => {
    return { type: INCREMENT }
}
export const decrease = () => {
    return { type: DECREMENT }
}
export const reset = () => {
    return { type: RESET }
}





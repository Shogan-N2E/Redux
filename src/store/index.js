import { configureStore} from '@reduxjs/toolkit';
import counterSlice from './counter';
import authSlice from './auth';
// const counterReducer = (state = initialState, action) => {
//     switch (action.type) {
//         case INCREMENT:
//             return {count: state.count + 1, showCounter: state.showCounter};
//         case 'DECREMENT':
//             return {count: state.count - 1, showCounter: state.showCounter};
//         case 'INCREASE':
//             return {count: state.count + action.amount, showCounter: state.showCounter};
//         case 'TOGGLE':
//             return {count: state.count, showCounter: !state.showCounter};
//         default:
//             return state;
//     }
// } traditional way of writing reducer.

const store = configureStore({
    reducer: {
        counter: counterSlice.reducer,
        auth: authSlice.reducer}
});

export default store;
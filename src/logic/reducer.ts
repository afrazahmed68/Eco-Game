export const initialState = {
  step: 0,
  resources: {
    energy: 100,
    water: 100,
    pollution: 0,
  },
  lastChoice: null,
};

export default function reducer(state: any, action: any) {
  switch (action.type) {
    case "MAKE_CHOICE":
      return {
        ...state,
        step: state.step + 1,
        lastChoice: action.payload,
        resources: {
          energy: state.resources.energy + (action.payload.energy || 0),
          water: state.resources.water + (action.payload.water || 0),
          pollution: state.resources.pollution + (action.payload.pollution || 0),
        },
      };
    case "RESET":
      return { ...initialState };
    default:
      return state;
  }
}

// Each entry drives the actual site, both device menus and the comparison tools.
export const designs = [
  {id:'A', path:'',                    layout:'Cards',   logo:'Small', portrait:'city'},
  {id:'B', path:'home/cards-large/',   layout:'Cards',   logo:'Large', portrait:'office'},
  {id:'C', path:'home/buttons-small/', layout:'Buttons', logo:'Small', portrait:'studio'},
  {id:'D', path:'home/buttons-large/', layout:'Buttons', logo:'Large', portrait:'skyline'}
]

export const portraitFile = design => 'stanislav-ladnik-' + design.portrait + '.webp'

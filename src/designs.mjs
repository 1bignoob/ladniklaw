// Each menu references the same topic lists, regardless of screen size.
export const designs = [
  {id:'A',path:'',label:'Capitals',caption:'Two columns',logo:'header',portrait:'city',scene:'brooklyn-bridge',
    menus:[['Practice Areas','immigration injury']]},
  {id:'B',path:'home/cards-large/',label:'Small caps',caption:'Stacked topics',logo:'hero',portrait:'office',scene:'midtown',
    menus:[['Immigration','immigration federal'],['Practice Areas','injury']]},
  {id:'C',path:'home/buttons-small/',label:'Portrait',caption:'Rounded links',logo:'face',portrait:'skyline',scene:'heights',
    menus:[['Immigration Law','immigration'],['Federal Immigration Litigation','federal'],['Personal Injury','injury']]},
  {id:'D',path:'home/buttons-large/',label:'Liberty',caption:'New York Harbor',logo:'liberty',portrait:'studio',scene:'harbor',
    menus:[['Immigration Law','immigration federal'],['Personal Injury','injury']]}
]
export const portraitFile = design => 'stanislav-ladnik-'+design.portrait+'.webp'

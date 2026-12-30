// Each menu references the same topic lists, regardless of screen size.
const office='Law Office of Stanislav Ladnik PC'
export const designs = [
  {id:'A',path:'',label:'Office',caption:'Practice Areas',brand:office,logo:'header',portrait:'city',scene:'brooklyn-bridge',
    menus:[['Practice Areas','immigration federal injury']]},
  {id:'B',path:'home/cards-large/',label:'Law Group',caption:'Hero seal',brand:'Stanislav Ladnik Law Group',logo:'hero',portrait:'office',scene:'midtown',
    menus:[['Immigration','immigration federal'],['Practice Areas','injury']]},
  {id:'C',path:'home/buttons-small/',label:'Portrait',caption:'Separate menus',brand:office,logo:'face',portrait:'skyline',scene:'heights',
    menus:[['Immigration Law','immigration'],['Federal Immigration Litigation','federal'],['Personal Injury','injury']]},
  {id:'D',path:'home/buttons-large/',label:'Liberty',caption:'New York Harbor',brand:office,logo:'liberty',portrait:'studio',scene:'harbor',
    menus:[['Immigration Law','immigration federal'],['Personal Injury','injury']]}
]
export const portraitFile = design => 'stanislav-ladnik-'+design.portrait+'.webp'

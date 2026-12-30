// Each menu lists its columns in display order. All four designs share the same routes.
const office='Law Office of Stanislav Ladnik PC'
export const designs = [
  {id:'A',path:'',label:'Office',caption:'Service menu',brand:office,logo:'header',portrait:'city',sticky:true,
    menus:[['Practice Areas','visas defense federal injury','Immigration Law']]},
  {id:'B',path:'home/cards-large/',label:'Law Group',caption:'Hero logo',brand:'Stanislav Ladnik Law Group',logo:'hero',portrait:'office',
    menus:[['Immigration','visas defense federal','Applications & Court Defense'],['Practice Areas','injury']]},
  {id:'C',path:'home/buttons-small/',label:'Portrait',caption:'Split menus',brand:office,logo:'face',portrait:'studio',heroPortrait:'skyline',sticky:true,
    menus:[['Immigration','visas defense'],['Federal Immigration Litigation','federal'],['Personal Injury','injury']]},
  {id:'D',path:'home/buttons-large/',label:'Signature',caption:'Immigration first',brand:office,logo:'signature',portrait:'skyline',
    menus:[['Immigration','visas'],['Court & Detention','defense federal'],['Personal Injury','injury']]}
]
export const portraitFile = design => 'stanislav-ladnik-'+design.portrait+'.webp'

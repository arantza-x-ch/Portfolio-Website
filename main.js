/**fdsfd */
const menu = document.getElementsByClassName('menu-item');
const contents = document.getElementsByClassName('main-content');

console.log(menu.length)

let actual_content = document.getElementsByClassName('main-content')[0];
console.log(contents.length)
console.log(actual_content)

/*** Add click event on buttons for display content ***/
for ( var item of menu ) {
        let value_id = item.getAttribute('id');
        console.log("menu-item:::::::::::"+value_id);

        item.addEventListener('click', () => showContent(value_id) );
}


function showContent(name_id) {
    console.log("param____"+name_id);
    //hidde old selection
    actual_content.classList.toggle('hidden');
    //update content selection 
    actual_content = document.getElementById(name_id);
    actual_content.classList.toggle('hidden');   
}
 

function setActive(option, position) {
    let value_ID = option.getAttribute('id');
    let my_content = contents[position];
    my_content.classList.toggle('hidden');
};
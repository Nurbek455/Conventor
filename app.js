let output=document.getElementById('output');
output.style.visibility='hidden';
let currencyInput=document.getElementById('currencyInput');
// console.log(currencyInput);
currencyInput.addEventListener('input',(e)=>{
    // console.log(e.target.value);
    let inputValue=e.target.value;
    // console.log(inputValue);
    if(inputValue>0){
        output.style.visibility='visible';
        let rubl=document.getElementById('rublOutput');
        let dollor=document.getElementById('dollorOutput');
        let euro=document.getElementById('euroOutput');
        let yuan=document.getElementById('yuanOutput');
        rubl.innerHTML=Math.floor((inputValue/154));
        dollor.innerHTML=Math.floor((inputValue/154));
        euro.innerHTML=Math.floor((inputValue/154));
        yuan.innerHTML=Math.floor((inputValue/154));
    }
    else{
        alert('Noldan farqli musbat son kiriting');
        let current=document.getElementById('currencyInput');
        current.value='';
        output.style.visibility='hidden'
    }
})
let email=document.querySelector('#email');
let error=document.querySelector('.error');
let submit=document.querySelector('.sub');
let form=document.querySelector('form');
let successPage=document.querySelector('.success');

submit.addEventListener('click',(e)=>{
    e.preventDefault();
    if(email.value===''){
        email.classList.remove('invalid');
        error.textContent='';
        error.style.display='none';
    }
    if (!email.checkValidity() || email.value.trim() === '') {
        error.textContent = 'Valid email required';
        error.style.display = 'inline-block';
        email.classList.add('invalid');
        return;
    }
    else{
    email.classList.remove('invalid');
    error.style.display='none';

    form.style.display='none';
    successPage.style.display='flex';
    }
});
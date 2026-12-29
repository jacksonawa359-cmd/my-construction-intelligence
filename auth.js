(function(){
  const modal=document.getElementById('loginModal');
  const form=document.getElementById('loginForm');
  const email=document.getElementById('authEmail');
  const password=document.getElementById('authPassword');
  const submit=document.getElementById('authSubmit');
  const message=document.getElementById('authMessage');
  const toggle=document.getElementById('registerToggle');
  const headerButton=document.getElementById('loginOpen');
  if(!window.supabase || !window.MYCI_SUPABASE_PUBLISHABLE_KEY || window.MYCI_SUPABASE_PUBLISHABLE_KEY.includes('PASTE_')){
    message.textContent='Supabase connection key is not configured yet. Open supabase-config.js and add the publishable key.';
    form.addEventListener('submit',e=>{e.preventDefault();message.textContent='Please configure the Supabase publishable key before testing sign-in.';});
    toggle.addEventListener('click',()=>{message.textContent='First add the Supabase publishable key in supabase-config.js.';});
    return;
  }
  const client=window.supabase.createClient(window.MYCI_SUPABASE_URL,window.MYCI_SUPABASE_PUBLISHABLE_KEY);
  let registerMode=false;
  function say(text){message.textContent=text;}
  function setMode(value){registerMode=value;submit.textContent=registerMode?'Create account':'Sign in';toggle.textContent=registerMode?'Back to sign in':'Create an account';password.autocomplete=registerMode?'new-password':'current-password';say(registerMode?'Create your MYCI account using your email address.':'Sign in to your MYCI account.');}
  toggle.addEventListener('click',()=>setMode(!registerMode));
  form.addEventListener('submit',async e=>{
    e.preventDefault(); submit.disabled=true; submit.textContent=registerMode?'Creating account…':'Signing in…';
    const emailValue=email.value.trim(); const passwordValue=password.value;
    try{
      if(registerMode){
        const {data,error}=await client.auth.signUp({email:emailValue,password:passwordValue,options:{emailRedirectTo:window.location.origin}});
        if(error) throw error;
        say(data.session?'Account created. You are now signed in.':'Registration received. Please check your inbox and confirm your email before signing in.');
        if(data.session){modal.hidden=true;}
      }else{
        const {error}=await client.auth.signInWithPassword({email:emailValue,password:passwordValue});
        if(error) throw error;
        say('Signed in successfully.'); modal.hidden=true;
      }
    }catch(err){say(err.message||'Something went wrong. Please try again.');}
    finally{submit.disabled=false;submit.textContent=registerMode?'Create account':'Sign in';}
  });
  async function refreshSession(){
    const {data}=await client.auth.getSession();
    if(data.session){headerButton.textContent='Sign out';headerButton.title=data.session.user.email||'Signed in';}
    else{headerButton.textContent='Sign in';headerButton.title='';}
  }
  headerButton.addEventListener('click',async e=>{
    if(headerButton.textContent==='Sign out'){
      e.stopImmediatePropagation(); await client.auth.signOut(); await refreshSession();
      if(typeof toast==='function') toast('Signed out.');
    }else{setMode(false);}
  },true);
  client.auth.onAuthStateChange(()=>refreshSession());
  refreshSession();
})();

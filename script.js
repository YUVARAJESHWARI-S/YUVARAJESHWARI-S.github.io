document.getElementById("form").onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);
location.href="mailto:sureshpriya1706@gmail.com?subject="+encodeURIComponent("Portfolio message from "+d.get("name"))+"&body="+encodeURIComponent(d.get("message")+"\n\n"+d.get("email"))};

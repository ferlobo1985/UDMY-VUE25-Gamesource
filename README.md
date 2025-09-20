rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

	
	function isAuthenticated(){
  	return request.auth.uid != null
  }
  
  function isAuthAndAdmin(){
  	return request.auth.uid != null
    && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true
  }
  
  match /articles/{documents=**}{
  	allow read:if true;
    allow create,write,update,delete: if isAuthAndAdmin()
  }
  
  match /users/{userId}{
  	allow read,update,delete:if request.auth.uid == userId;
    allow create: if isAuthenticated();
  }


  }
}
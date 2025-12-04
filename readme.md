# Test et qualité 
## SERVER START
Pour lancé le serveur il faut faire la commande : 
```
npm run dev  
```

## SONAR TP 
Pour lancé l'annalyse de sonar il faut faire la commande : 
```
npm run sonar  
```

Puis aller sur l'url :
[localhost:9000](http://localhost:9000)

![screen home page sonar](../express-archi-test-qualite/imgMD/sonarProjects.png)
![screen details page sonar](../express-archi-test-qualite/imgMD/sonarDetails.png)

## TEST TP 

Pour lancé un test il faut faire la commande : 
```
npm run test 
```

![screen return Test](../express-archi-test-qualite/imgMD/Capture%20d'écran%202025-12-04%20135633.png "This is a sample image.")

## Shema 

![screen return Test](../express-archi-test-qualite/imgMD/schema.png "This is a sample image.")
![screen return Test](../express-archi-test-qualite/imgMD/test.png "This is a sample image.")
 

Quel est la diff entre un test unitaire et un test END to END

CI u: + rapidité 
      - ne test pas tous 

CD -> e2e : - lent
            + test tous 

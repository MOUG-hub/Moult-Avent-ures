const preambule = [		// Texte de Préambule et Explications
[`Bienvenue dans cette Aventure littéraire à choix, où VOUS décidez de la direction de votre aventure grâce aux choix que vous faites à la fin de chaque chapitre.`],
[`Du 1er au 24 Décembre, tous les jours à 12h, vous pouvez découvrir un nouveau chapitre disponible (ex : le 5 décembre à 12h, les chapitres 1 à 5 sont disponibles). 
Ensuite, le reste de l'année, tous les chapitres sont débloqués.`],
[`Tous les ans, en Décembre, une nouvelle “branche” de l'aventure devient accessible, c'est pourquoi pour le moement certains choix ne sont pas possibles dans les deux premiers chapitres. Cependant, à partir du chapitre 3 vous avez accès à tous les choix.`],
[`À la fin de chaque chapitre, à partir du Chapitre 2, en plus du bouton permettant de valider votre choix pour le chapitre suivant, vous avez la possibilité de sauvegarder votre progression. 
Lorsque vous appuyez sur le bouton “Sauvegarder Aventure”, vous téléchargez automatiquement un fichier “MoultAventUres.json” à retrouver dans votre dossier de téléchargement habituel.`],
[`En appuyant sur le bouton “Charger votre Aventure”, vous pouvez charger le fichier “.json” préalablement enregistré, et ainsi retrouver votre Aventure là où vous l'avez arrêtée.`],
[`Notes: ce projet, qui va être mis à jour pendant plusieurs années, est évolutif de notre côté, et il est possible qu'interviennent des réécritures (bien que les histoires globales restent inchangées) et des changements de design.
N'hésitez pas à nous remonter d'éventuels problèmes, et à nous partager vos avis et idées, en envoyant un email à :`],
[`moultunivers.game@gmail.com.`],
[`En vous souhaitant une bonne Aventure !`],
	]


const textIntro = [		// Textes de l'Intro, les 2 premiers Chapitres
	[	// Chapitre 1
		[	// C1 >0 : Intro
			[
[`De retour dans votre village natal pour passer les fêtes de fin d'années en famille, vous avez également retrouvé vos amis d'enfance. Vous ne les aviez pas revus depuis très longtemps, et après avoir quitté le lycée vous ne vous étiez jamais retrouvés tous les six.`],
[`Vous vous baladez, tout en vous remémorant des souvenirs, et vous passez devant cette étrange maison, qu'enfants vous disiez habitée par une sorcière.`],
[`Elle est à l'abandon depuis des années, le jardin est en friche, et le lierre grimpe le long des murs.
Il s'en dégage toujours une impression bizarre, qui aujourd'hui encore vous saisit les tripes.`],
[`"Alors, toujours les jetons d'explorer la “Maison de la sorcière” ?" vous lance Jérém, en faisant  “houhou” avec les mains.`],
[`Après un petit instant de réflexion, à observer la maison, vous répondez :`],
[`"Eh bien vous savez quoi ? Je crois qu'il est peut-être temps que l'on soit enfin fixé sur ce qui se trouve réellement dans cette baraque."`],
[`En regardant le visage de vos amis, vous voyez qu'ils ont l'air plutôt d'accord avec vous.`],
[`"Alors, allons-y !"`],
[`Vous passez par-dessus le petit muret, puis bataillez à travers les hautes herbes, pour finalement arriver devant la porte d'entrée. Vos amis arrivent peu après, et quand tout le monde est présent, vous saisissez la poignée pour l'ouvrir dans un geste solennel.`],
[`À l'intérieur, vous trouvez une maison pleine de poussière et de toiles d'araignées, mais c'est Chloé qui arrive à énoncer ce qui semble vous déranger : "C'est marrant, j'imaginais qu'après toutes ces années la maison aurait été pillée, et qu'elle serait aussi plus délabrée."`],
[`Effectivement, la maison est encore remplie de meubles et d'objets, et hormis un gros ménage, on pourrait presque encore y habiter.`],
[`Karim vous sort de vos pensées en claquant des mains : "Bon, on va pas visiter que le hall d'entrée, si ?"`],
[`Vous discutez un moment pendant lequel tout le monde partage ses envies : certains veulent aller voir la cave, qui pourrait renfermer des objets étranges, et parfois glauques ; d'autres veulent plutôt aller explorer le grenier, car il s'y trouve souvent de belles trouvailles, notamment historiques ; et d'autres encore préfèrent rester au rez-de-chaussée, pour possiblement en apprendre plus sur l'ancien habitant.`],
[`Et vous, que préférez-vous aller explorer :`],
			],
			[
[`La Cave`],
[`Le Grenier`],
[`Le Rez-de-Chaussé`],
			],
			[
[0],
[1],
[2],
			],
		],	// Fin C1 >0

	],	// Fin Chapitre 1


	[	// Chapitre 2
		[	// 0 : La Cave
			[
[`La Cave n'est pas encore prête à vous recevoir.`],
			],
			[
[`Le Miroir`],
[`La Faille`],
			],
			[
[0],
[1],
			],

		],	// Fin C2 >0

		[	// 1 : Le Grenier
			[
[`Alors que tout le monde se sépare, Camille monte l'échelle qui mène au grenier, et vous faites de même.`],
[`Après avoir passé la trappe, vous arrivez dans une petite pièce sous les combles, faiblement éclairée par la lumière du jour qui arrive, tant bien que mal, à passer par une fenêtre ronde en partie obstruée par des affaires entreposées devant. Le lieu est rempli d'armoires, d'étagères et de cartons. Il n'est pas aisé de s'y déplacer, ni même de savoir par où commencer.`],
[`Alors que Camille a déjà commencé à ouvrir quelques armoires et à fouiller des cartons, vous êtes resté à l'entrée et observez les étagères. Vous apercevez deux objets qui vous intriguent plus que les autres : une sorte de casque VR, et une épée médiévale.`],
[`Que préférez-vous aller voir :`],
			],
			[
[`Le Casque VR`],
[`L'Épée`],
			],
			[
[2],
[3],
			],

		],	// Fin C1 >1
		

		[	// 2:  Le Rez-de-Chaussé
			[
[`Le Rez-de-chaussée n'est pas encore prête à vous recevoir.`],
			],
			[
[`Le Tableau`],
[`La Boule à Neige`],
			],
			[
[4],
[5],
			],

		],	// Fin C1 >2

	],	// Fin Chapitre 2

]	// Fin textesIntro


class MainMenu extends Phaser.Scene {
    constructor() {
        super('mainmenuScene')
        console.log('MainMenu: constructor')
    }

    init() {
        console.log('MainMenu: init')
        this.hp = 100
        this.exp = 0
        console.log(`HP: ${this.hp} EXP: ${this.exp} `)
        console.log(this)
    }


    create() {
        console.log('MainMenu: create')

        let playerStats = {
            HP: this.hp,
            EXP: this.exp
        }

        console.log(playerStats)

        this.scene.start('playScene', playerStats)
    }
}
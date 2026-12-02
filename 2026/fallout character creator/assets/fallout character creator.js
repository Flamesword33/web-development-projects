/** fallout character creator.js
    by Nathan Pelletier
    started July 30 2026

    Based off fallout 1. Website asks user for SPECIAL stats. 
    Creates a character sheet for a user based off their SPECIAL. 
    Second webpage will then ask the user to select 3 stats they are good at and for 2 optional perks.

    File will:
      Govern SPECIAL stats and point pool:
        Set a max of 10 for all SPECIAL stats                  --> DONE
        Set a min of 1 for all SPECIAL stats                   --> DONE
        Set min of 0 in the point pool                         --> DONE
        Link point pool decrease with SPECIAL stat increases   --> DONE was overcomplicating
      Govern current page stats: 
        Link SPECIAL to HP                                     --> DONE
        Link SPECIAL to AP                                     --> DONE
        Link SPECIAL to other derived stats                    --> DONE


    I'm changing plus_sign/minus_sign to change_st("+/-") to cut down on the number of if/then calls
      That way its 1 function per stat and each handles its own sub stats
      Instead of 1 if/then per stat (5), there is now only 2 if/thens but 5 extra functions 

    CH, IN lacks sub stats

    change i'd like to make: get the stat object during the change functions

    === BUGS ===
          
 */

/** change_st(plus_or_minus)
 * @description: 
 * Takes either a + or - and calls plus_sign("ST") or minus_sign("ST"). 
 * Additionally calls set_hp() and set_carry_weight()
 * @param {String} plus_or_minus: expects either a "+" or "-"
 * @requires plus_sign(String)
 * @requires minus_sign(String)
 * @requires set_hp()
 * @requires set_carry_weight() 
 */
function change_st(plus_or_minus){
  if(plus_or_minus == "+"){
    plus_sign("ST");
  }
  else if(plus_or_minus == "-"){
    minus_sign("ST");
  }
  //stats associated with st here
  set_hp();
  set_carry_weight();
}//change_st


/** change_pe(plus_or_minus)
 * @description: 
 * Takes either a + or - and calls plus_sign("PE") or minus_sign("PE"). 
 * Additionally calls set_effective_range()
 * @param {String} plus_or_minus: expects either a "+" or "-"
 * @requires plus_sign(String)
 * @requires minus_sign(String)
 * @requires set_effective_range() 
 */
function change_pe(plus_or_minus){
  if(plus_or_minus == "+"){
    plus_sign("PE");
  }
  else if(plus_or_minus == "-"){
    minus_sign("PE");
  }
  //stats associated with pe here
  set_effective_range(); //also sets sequence
}//change_pe

/** change_en(plus_or_minus)
 * @description: 
 * Takes either a + or - and calls plus_sign("EN") or minus_sign("EN"). 
 * Additionally calls set_hp() and set_resitance()
 * @param {String} plus_or_minus: expects either a "+" or "-" 
 * @requires plus_sign(String)
 * @requires minus_sign(String)
 * @requires set_hp()
 * @requires set_resistance()
 */
function change_en(plus_or_minus){
  if(plus_or_minus == "+"){
    plus_sign("EN");
  }
  else if(plus_or_minus == "-"){
    minus_sign("EN");
  }
  //stats associated with en here
  set_hp();
  set_resistance(); //poison, radiation, healing rate
}//change_en

function change_in(plus_or_minus){
  if(plus_or_minus == "+"){
    plus_sign("IN");
  }
  else if(plus_or_minus == "-"){
    minus_sign("IN");
  }
  //stats associated with in here
  set_in(); 
}

/** change_ag(plus_or_minus)
 * Takes either a + or - and calls plus_sign("AG") or minus_sign("AG"). 
 * Additionally calls set_ap()
 * @param {String} plus_or_minus: expects either a "+" or "-" 
 * @requires plus_sign(String)
 * @requires minus_sign(String)
 * @requires set_ap()
 */
function change_ag(plus_or_minus){
  if(plus_or_minus == "+"){
    plus_sign("AG");
  }
  else if(plus_or_minus == "-"){
    minus_sign("AG");
  }
  //stats associated with st here
  set_ap();
}//change_ag

/** change_lk(plus_or_minus)
 * Takes either a + or - and calls plus_sign("LK") or minus_sign("LK"). 
 * Additionally calls set_crit()
 * @param {String} plus_or_minus: expects either a "+" or "-" 
 * @requires plus_sign(String)
 * @requires minus_sign(String)
 * @requires set_crit()
 */
function change_lk(plus_or_minus){
  if(plus_or_minus == "+"){
    plus_sign("LK");
  }
  else if(plus_or_minus == "-"){
    minus_sign("LK");
  }
  //stats associated with lk here
  set_crit();
}//change_lk

/**minus_sign(special)
 * Checks if Special value above 1
 * Reduces given special value by 1
 * Increases point total by 1 
 * Affects html associated with given special and point total
 * @param {String} special: Accepts "ST","PE","EN","AG","LK","CH","IN" 
 * @requires change_image(String)
 */
function minus_sign(special){
  change_image(special);
  let stat = parseInt(document.getElementById(special).innerHTML);
  let points = parseInt(document.getElementById("points-left").innerHTML);

  if(stat > 1){
    stat = stat - 1;
    points = points + 1;
  }

  document.getElementById(special).innerHTML = stat;
  document.getElementById("points-left").innerHTML = points;
}//minus_sign

/**plus_sign(int special)
 * Checks if Special value is below 10
 * Checks if point value is greater than 0
 * Increases Special value by 1
 * Reduces point value by 1
 * Affects html associated with given special and point total
 * @param {String} special: Accepts "ST","PE","EN","AG","LK","CH","IN" 
 * @requires change_image(String)
 */
function plus_sign(special){
  change_image(special);
  let stat = parseInt(document.getElementById(special).innerHTML);
  let points = parseInt(document.getElementById("points-left").innerHTML);

  if(points > 0 && stat < 10){
    stat = stat + 1;
    points = points - 1;
  }

  document.getElementById(special).innerHTML = stat;
  document.getElementById("points-left").innerHTML = points;
}//plus_sign

/**set_hp()
 * Sets hp based on ST and EN stats
 */
function set_hp(){
  let Strength = parseInt(document.getElementById("ST").innerHTML);
  let Endurance = parseInt(document.getElementById("EN").innerHTML);
  let HP = 15 + Strength + (2 * Endurance)

  //https://stackoverflow.com/questions/7409478/replace-innerhtml-of-all-divs-with-same-class
  let divs = document.getElementsByClassName("hp");
  [].slice.call( divs ).forEach(function ( div ) {
    div.innerHTML = HP;
  });
}//set_hp


/**set_ap()
 * Sets ap off AG stat
 */
function set_ap(){
  let Agility = parseInt(document.getElementById("AG").innerHTML);
  let AP = 5 + Math.floor(Agility/2);

  //https://stackoverflow.com/questions/7409478/replace-innerhtml-of-all-divs-with-same-class
  let divs = document.getElementsByClassName("ap");
  [].slice.call( divs ).forEach(function ( div ) {
    div.innerHTML = AP;
  });
}//set_ap


/**set_effective_range()
 * sets effective range and sequence off PE stat, also sets sequence
 */
function set_effective_range(){
  let perception = parseInt(document.getElementById("PE").innerHTML);
  let effective_range = perception * 5;
  let sequence = perception * 2;

  document.getElementById("effective-range").innerHTML = effective_range;
  document.getElementById("sequence").innerHTML = sequence;
}//set_effective_range

/**set_carry_weight()
 * sets carry weight and unarmed damage bonus off ST
 */
function set_carry_weight(){
  let strength = parseInt(document.getElementById("ST").innerHTML);
  let carry_weight = strength * 25 + 25;
  let unarmed_dmg_bonus = strength - 5;
  if (unarmed_dmg_bonus < 1){
    unarmed_dmg_bonus = 1;
  } 

  document.getElementById("carry-weight").innerHTML = carry_weight;
  document.getElementById("unarmed-damage-bonus").innerHTML = unarmed_dmg_bonus;
}//set_carry_weight

/**set_resistance()
 * sets poison, radiation resistances and healing rate based on EN stat
 */
function set_resistance(){
  let endurance = parseInt(document.getElementById("EN").innerHTML);
  let poison = endurance * 5;
  let radiation = endurance * 2;
  let heal_rate = Math.floor(endurance/3) + 1;
  let hp_per_level = Math.floor(endurance/2) + 2;

  document.getElementById("poison-resist").innerHTML = poison;
  document.getElementById("rad-resist").innerHTML = radiation;
  document.getElementById("heal-rate").innerHTML = heal_rate;
  document.getElementById("hp-lvl").innerHTML = hp_per_level;
}//set_resistance

function set_in(){
  let intelligence = parseInt(document.getElementById("IN").innerHTML);
  let perk_points_per_level = intelligence*2 + 5;

  document.getElementById("perk-points").innerHTML = perk_points_per_level;
}

/**set_crit()
 * sets crit based on LK stat
 */
function set_crit(){
  let luck = parseInt(document.getElementById("LK").innerHTML);
  let crit = luck;

  document.getElementById("crit-chance").innerHTML = crit;
}//set_crit

/**next_page()
 * sets the url for the next page with the current SPECIAL values
 * jumps to the next html page
 * <!--href="../fallout character creator/assets/stats screen.html?ST=5&PE=5&EN=5&CH=5&IN=5&AG=5&LK=5"-->
 */
function next_page(){
  let stats = [document.getElementById("ST").innerHTML,
            document.getElementById("PE").innerHTML,
            document.getElementById("EN").innerHTML,
            document.getElementById("CH").innerHTML,
            document.getElementById("IN").innerHTML,
            document.getElementById("AG").innerHTML,
            document.getElementById("LK").innerHTML];
  let special = ["ST", "PE", "EN", "CH", "IN", "AG", "LK"];
  let url = "../fallout character creator/assets/stats screen.html?";
  for(let x=0; x < stats.length - 1; x++){
    url = url + special[x] + "=" + stats[x] + "&";
  }
  url = url + special[6] + "=" + stats[6];
  window.open(url);
}//next_page()

//let enemy_count = Number(document.getElementById("enemy-count").value);
//document.getElementById(id).style.property = new style

/**change_image(stat)
 * swaps the main page image for another based on stat.png
 * calls change_text(stat)
 * @param {String} stat: Accepts "ST","PE","EN","AG","LK","CH","IN" 
 * @requires change_text(String)
 */
function change_image(stat){
  let images = document.getElementsByClassName("center-image");
  let url = "../fallout character creator/assets/" + stat + ".png"
  images[0].src = url;

  change_text(stat);
}//change_image

/**change_text(stat)
 * sets the html image text to a new custom string based on stat
 * @param {String} stat: Accepts "ST","PE","EN","AG","LK","CH","IN" 
 */
function change_text(stat){
  let new_text = "";
  if(stat == "ST"){
    new_text = "Strength is a measure of your raw physical power. It affects your initial health, how much you can carry, and determines the effectiveness of all melee attacks.";
  }
  else if(stat == "PE"){
    new_text = "Perception is your environmental awareness and sixth sense, and affects effective range, turn order, ranged attacks and medical skills";
  }
  else if(stat == "EN"){
    new_text = "Endurance is the measure of overall physical fitness. It affects your health, resistances, healing rate and unarmed combat";
  }
  else if(stat == "CH"){
    new_text = "Charisma is your ability to charm and convince others. It affects your ability to persuade others and prices when you barter.";
  }
  else if(stat == "IN"){
    new_text = "Intelligence is the measure of your book and street smarts. It affects your perk points earned each level, energy weapons and medical skills";
  }
  else if(stat == "AG"){
    new_text = "Agility is a measure of your overall finesse and reflexes. It affects your Action Points, light weapons and your ability to sneak.";
  }
  else if(stat == "LK"){
    new_text = "Luck is a measure of your general good fortune. It affects crit hits, traps/mines and gambling";
  }

  document.querySelector("footer p.main-text").innerHTML = new_text;
  //document.getElementsByClassName("main-text")[0].innerHTML = new_text;
}//change_text

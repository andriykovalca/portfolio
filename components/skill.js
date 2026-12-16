import skillStyles from './skillStyles.module.scss'

const Skill = ({ name, icon }) => {
    return (
        <div className={skillStyles.skill} title={name} aria-label={name}>
            <i className={icon} aria-hidden="true"></i>
        </div>
    );
}

export default Skill;
import React, {
  useMemo,
} from 'react';
import { Modal } from 'react-bootstrap';
import { IMAGES_URL } from 'src/constant/images';
import {
  ChickenImg,
} from 'src/components/chickenImg';
import { traitLabels } from 'src/constant/traitLabels';
import { chickenLegName } from 'src/constant';

export function FusionLockTraits({
  open,
  lockedTraits,
  materialChickenA,
  materialChickenB,
  fusionPrices,
  serums,
  totalSerums,
  onClose,
  onChange,
}: {
  open: boolean
  lockedTraits: any
  materialChickenA: any
  materialChickenB: any
  fusionPrices: any,
  serums: number,
  totalSerums: number
  onClose: () => void
  onChange: (group: string, value: any) => void
}) {
  const fusionPriceA = useMemo(() => ((fusionPrices && materialChickenA && fusionPrices[materialChickenA.id]) || []).reduce((object, item) => ({
    ...object,
    [item.trait]: {
      serums: item.serums,
      value: item.value,
    },
  }), {}), [fusionPrices, materialChickenA]);
  const fusionPriceB = useMemo(() => ((fusionPrices && materialChickenB && fusionPrices[materialChickenB.id]) || []).reduce((object, item) => ({
    ...object,
    [item.trait]: {
      serums: item.serums,
      value: item.value,
    },
  }), {}), [fusionPrices, materialChickenB]);

  return (
    <>
      <Modal
        centered
        dialogClassName="lock-traits-modal"
        show={open}
        onHide={() => onClose()}
      >
        <Modal.Header>
          <Modal.Title className="ml-auto">
            Lock traits to guarantee they appear on your fused chicken.
          </Modal.Title>
          <button type="button" className="close" onClick={() => onClose()}>
            <span aria-hidden="true">
              <img src={IMAGES_URL.CLOSEICON} alt="" />
            </span>
          </button>
        </Modal.Header>
        <Modal.Body>
          <table>
            <tr>
              <th>{materialChickenA && <ChickenImg src={materialChickenA.image} size={50} />}</th>
              <th><i className="fa fa-lock" /></th>
              <th>{materialChickenB && <ChickenImg src={materialChickenB.image} size={50} />}</th>
            </tr>
            {fusionPriceA && fusionPriceB && (
              <>
                <tr>
                  <td>
                    <div className="flex justify-end">
                      <img width={30} className="serum" src={IMAGES_URL.SERUM} alt="serum" />
                    </div>
                  </td>
                  <td className="group-title">Alpha Traits</td>
                  <td>
                    <div className="flex">
                      <img width={30} className="serum" src={IMAGES_URL.SERUM} alt="serum" />
                    </div>
                  </td>
                </tr>
                <LockTraitRow
                  group="alpha"
                  trait="heritage"
                  materialChickenA={materialChickenA}
                  materialChickenB={materialChickenB}
                  fusionPriceA={fusionPriceA}
                  fusionPriceB={fusionPriceB}
                  lockedTraits={lockedTraits}
                  onChange={onChange}
                />
                <LockTraitRow
                  group="alpha"
                  trait="perfection"
                  materialChickenA={materialChickenA}
                  materialChickenB={materialChickenB}
                  fusionPriceA={fusionPriceA}
                  fusionPriceB={fusionPriceB}
                  lockedTraits={lockedTraits}
                  onChange={onChange}
                />
                <LockTraitRow
                  group="alpha"
                  trait="talent"
                  materialChickenA={materialChickenA}
                  materialChickenB={materialChickenB}
                  fusionPriceA={fusionPriceA}
                  fusionPriceB={fusionPriceB}
                  lockedTraits={lockedTraits}
                  onChange={onChange}
                />
                <LockTraitRow
                  group="alpha"
                  trait="stripes"
                  materialChickenA={materialChickenA}
                  materialChickenB={materialChickenB}
                  fusionPriceA={fusionPriceA}
                  fusionPriceB={fusionPriceB}
                  lockedTraits={lockedTraits}
                  onChange={onChange}
                />
                <tr>
                  <td />
                  <td className="group-title">Beta Traits</td>
                  <td />
                </tr>
                <LockTraitRow
                  group="beta"
                  trait="baseBody"
                  materialChickenA={materialChickenA}
                  materialChickenB={materialChickenB}
                  fusionPriceA={fusionPriceA}
                  fusionPriceB={fusionPriceB}
                  lockedTraits={lockedTraits}
                  onChange={onChange}
                />
                <LockTraitRow
                  group="beta"
                  trait="beakColor"
                  materialChickenA={materialChickenA}
                  materialChickenB={materialChickenB}
                  fusionPriceA={fusionPriceA}
                  fusionPriceB={fusionPriceB}
                  lockedTraits={lockedTraits}
                  onChange={onChange}
                />
                <LockTraitRow
                  group="beta"
                  trait="beakAccessory"
                  materialChickenA={materialChickenA}
                  materialChickenB={materialChickenB}
                  fusionPriceA={fusionPriceA}
                  fusionPriceB={fusionPriceB}
                  lockedTraits={lockedTraits}
                  onChange={onChange}
                />
                <LockTraitRow
                  group="beta"
                  trait="combWattleColor"
                  materialChickenA={materialChickenA}
                  materialChickenB={materialChickenB}
                  fusionPriceA={fusionPriceA}
                  fusionPriceB={fusionPriceB}
                  lockedTraits={lockedTraits}
                  onChange={onChange}
                />
                <LockTraitRow
                  group="beta"
                  trait="eyesType"
                  materialChickenA={materialChickenA}
                  materialChickenB={materialChickenB}
                  fusionPriceA={fusionPriceA}
                  fusionPriceB={fusionPriceB}
                  lockedTraits={lockedTraits}
                  onChange={onChange}
                />
                <LockTraitRow
                  group="beta"
                  trait="gender"
                  materialChickenA={materialChickenA}
                  materialChickenB={materialChickenB}
                  fusionPriceA={fusionPriceA}
                  fusionPriceB={fusionPriceB}
                  lockedTraits={lockedTraits}
                  onChange={onChange}
                />
                <LockTraitRow
                  group="beta"
                  trait="legs"
                  materialChickenA={materialChickenA}
                  materialChickenB={materialChickenB}
                  fusionPriceA={fusionPriceA}
                  fusionPriceB={fusionPriceB}
                  lockedTraits={lockedTraits}
                  onChange={onChange}
                />
                <tr>
                  <td />
                  <td className="group-title">Gamma Traits</td>
                  <td />
                </tr>
                <LockTraitRow
                  group="gamma"
                  trait="distancePreference"
                  materialChickenA={materialChickenA}
                  materialChickenB={materialChickenB}
                  fusionPriceA={fusionPriceA}
                  fusionPriceB={fusionPriceB}
                  lockedTraits={lockedTraits}
                  onChange={onChange}
                />
                <LockTraitRow
                  group="gamma"
                  trait="talentPreference"
                  materialChickenA={materialChickenA}
                  materialChickenB={materialChickenB}
                  fusionPriceA={fusionPriceA}
                  fusionPriceB={fusionPriceB}
                  lockedTraits={lockedTraits}
                  onChange={onChange}
                />
                <LockTraitRow
                  group="gamma"
                  trait="terrainPreference"
                  materialChickenA={materialChickenA}
                  materialChickenB={materialChickenB}
                  fusionPriceA={fusionPriceA}
                  fusionPriceB={fusionPriceB}
                  lockedTraits={lockedTraits}
                  onChange={onChange}
                />
                <LockTraitRow
                  group="gamma"
                  trait="consistency"
                  materialChickenA={materialChickenA}
                  materialChickenB={materialChickenB}
                  fusionPriceA={fusionPriceA}
                  fusionPriceB={fusionPriceB}
                  lockedTraits={lockedTraits}
                  onChange={onChange}
                />
                <tr>
                  <td />
                  <td>
                    <div className="serums-status">
                      <span>
                        {serums}
                        {' '}
                        /
                        {' '}
                        {totalSerums}
                      </span>
                      <img width={20} className="serum" src={IMAGES_URL.SERUM} alt="serum" />
                    </div>
                  </td>
                  <td />
                </tr>
                <tr>
                  <td />
                  <td>
                    <div className="close-btn" />
                  </td>
                  <td />
                </tr>
              </>
            )}
          </table>
        </Modal.Body>
      </Modal>
    </>
  );
}

function LockTraitRow({
  group,
  trait,
  materialChickenA,
  materialChickenB,
  fusionPriceA,
  fusionPriceB,
  lockedTraits,
  onChange,
}) {
  const disabledChickenIds = useMemo(() => {
    const materialChickens = [materialChickenA, materialChickenB];

    const lockedTraitAlpha = lockedTraits?.alpha?.trait;
    const lockedTraitBeta = lockedTraits?.beta?.trait;
    const lockedTraitGamma = lockedTraits?.gamma?.trait;

    const alphaChicken = materialChickens.find((chicken) => chicken.id === lockedTraits?.alpha?.chickenId);
    const betaChicken = materialChickens.find((chicken) => chicken.id === lockedTraits?.beta?.chickenId);

    // Rooster can't have Blue Egg talent
    if (alphaChicken && lockedTraitAlpha === 'talent' && alphaChicken[lockedTraitAlpha] === 'Blue Egg' && trait === 'gender') {
      return materialChickens.filter((chicken) => chicken[trait] === 'Rooster').map((chicken) => chicken.id);
    }

    if (betaChicken && lockedTraitBeta === 'gender' && betaChicken[lockedTraitBeta] === 'Rooster' && trait === 'talent') {
      return materialChickens.filter((chicken) => chicken[trait] === 'Blue Egg').map((chicken) => chicken.id);
    }

    // Talent preference can\'t be locked with either beak color of Robot, Glitter, Falcon, or Dragon together
    const specialBeakColors = ['Robot', 'Glitter', 'Falcon', 'Dragon'];
    if (betaChicken && lockedTraitBeta === 'beakColor' && specialBeakColors.includes(betaChicken[lockedTraitBeta]) && trait === 'talentPreference') {
      return materialChickens.map((chicken) => chicken.id);
    }

    if (lockedTraitGamma === 'talentPreference' && trait === 'beakColor') {
      return materialChickens.filter((chicken) => specialBeakColors.includes(chicken[trait])).map((chicken) => chicken.id);
    }

    // Robot, Classic, Runic base bodies can\'t be locked with stripes
    const speicalBaseBodies = ['Robot', 'Classic', 'Runic'];
    if (betaChicken && lockedTraitBeta === 'baseBody' && speicalBaseBodies.includes(betaChicken[lockedTraitBeta]) && trait === 'stripes') {
      return materialChickens.filter((chicken) => chicken[trait]).map((chicken) => chicken.id);
    }

    if (alphaChicken && lockedTraitAlpha === 'stripes' && alphaChicken[lockedTraitAlpha] && trait === 'baseBody') {
      return materialChickens.filter((chicken) => speicalBaseBodies.includes(chicken[trait])).map((chicken) => chicken.id);
    }

    return [];
  }, [trait, lockedTraits, materialChickenA, materialChickenB]);

  return (
    <tr>
      <td>
        <LockTrait
          materialChicken={materialChickenA}
          group={group}
          disabled={disabledChickenIds.includes(materialChickenA.id)}
          trait={trait}
          fusionPrices={fusionPriceA}
          lockedTraits={lockedTraits}
          onChange={onChange}
          position="right"
        />
      </td>
      <td>{traitLabels[trait]}</td>
      <td>
        <LockTrait
          materialChicken={materialChickenB}
          group={group}
          disabled={disabledChickenIds.includes(materialChickenB.id)}
          trait={trait}
          fusionPrices={fusionPriceB}
          lockedTraits={lockedTraits}
          onChange={onChange}
          position="left"
        />
      </td>
    </tr>
  );
}

function LockTrait({
  position = 'left',
  materialChicken,
  fusionPrices,
  lockedTraits,
  group,
  trait,
  onChange,
  disabled,
}) {
  const traitValue = fusionPrices && fusionPrices[trait];
  const label = useMemo(() => {
    if (!traitValue) {
      return '';
    }
    if (trait === 'perfection') {
      return `${traitValue.value}%`;
    }

    if (trait === 'legs') {
      return chickenLegName[traitValue.value] || 'Normal';
    }

    if (trait === 'stripes' && traitValue.value === 'any') {
      return 'Yes';
    }

    if (traitValue.value === 'any') {
      return '?';
    }

    return traitValue.value || 'None';
  }, [trait, traitValue]);
  if (!traitValue || !materialChicken) {
    return <></>;
  }

  const isSelected = lockedTraits && lockedTraits[group]?.trait === trait && lockedTraits[group]?.chickenId === materialChicken.id;

  return (
    <div className={`flex items-center trait-item ${position}`}>
      {position === 'left' && (
        <div className="trait-serums mr-2">
          {traitValue.serums}
        </div>
      )}
      <div className={`custom-checkbox ${position} ${disabled ? 'disabled' : ''}`}>
        <label className="mb-0">
          <input
            type="checkbox"
            disabled={disabled}
            checked={isSelected}
            onClick={() => onChange(group, isSelected ? null : {
              chickenId: materialChicken.id,
              trait,
            })}
          />
          {label}
        </label>
      </div>
      {position === 'right' && (
        <div className="trait-serums ml-2">
          {traitValue.serums}
        </div>
      )}
    </div>
  );
}

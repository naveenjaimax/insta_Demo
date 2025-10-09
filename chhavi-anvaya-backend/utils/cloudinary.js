
  static async disburseMarketingplan(
    findTopnineLayers,
    amount,
    comissionHelpedUsername
  ) {
    console.log("first super bonus methods");
    const RecentUpliner = findTopnineLayers[0];
    const RecentUplinerPlus1 = findTopnineLayers[1];
    const RecentUplinerPlus2 = findTopnineLayers[2];
    const RecentUplinerPlus3 = findTopnineLayers[3];
    const RecentUplinerPlus4 = findTopnineLayers[4];
    const RecentUplinerPlus5 = findTopnineLayers[5];
    const RecentUplinerPlus6 = findTopnineLayers[6];
    const RecentUplinerPlus7 = findTopnineLayers[7];
    const RecentUplinerPlus8 = findTopnineLayers[8];

    const guduruGangasharFlex = ["JAIMAX564VNHC", "JAIMAX751VRBR"];
    const baduguLaxmanFlex = ["JAIMAX923DXLG", "JAIMAX156VODZ"];

    const isGuduruGangasharFlex = guduruGangasharFlex.every((flexUser) =>
      findTopnineLayers.some((i) => i.username === flexUser)
    );

    const isBollePalliKrishnamRajuExcuded = baduguLaxmanFlex.every((flexUser) =>
      findTopnineLayers.some((i) => i.username === flexUser)
    );

    const specialCaseuserstoGet5Percent = ["JAIMAX705QNZW", "JAIMAX873RNXE"];
    const specialCaseuserstoGet2Percent = "JAIMAX169TXXQ";
    const specialCaseuserstoGet7Percent = "JAIMAX751VRBR";
    const specialCaseuserstoGet4Percent = "JAIMAX564VNHC";

    const layerProcessing = [
      { item: RecentUpliner, percentage: null, isFirstLayer: true },
      { item: RecentUplinerPlus1, percentage: 4, isFirstLayer: false },
      { item: RecentUplinerPlus2, percentage: 3, isFirstLayer: false },
      { item: RecentUplinerPlus3, percentage: 2, isFirstLayer: false },
      { item: RecentUplinerPlus4, percentage: 2, isFirstLayer: false },
      { item: RecentUplinerPlus5, percentage: 3, isFirstLayer: false },
      { item: RecentUplinerPlus6, percentage: 2, isFirstLayer: false },
      { item: RecentUplinerPlus7, percentage: 3, isFirstLayer: false },
      { item: RecentUplinerPlus8, percentage: 1, isFirstLayer: false },
    ];

    for (const [
      layerIndex,
      { item: layerItem, percentage: basePercentage, isFirstLayer },
    ] of layerProcessing.entries()) {
      if (!layerItem) continue;

      const user = await User.findOne({ username: layerItem.username });
      if (!user) {
        console.log(`User not found: ${layerItem.username}`);
        continue;
      }

      const directRefsCount = await User.countDocuments({
        referenceId: layerItem.username,
        isActive: true,
        isBlock: false,
      });

      let percentage;

      if (isFirstLayer) {
        /// award special case here
        percentage = directRefsCount >= 11 ? 15 : 10;
        if (specialCaseuserstoGet5Percent.includes(user.username)) {
          percentage += 5;
        }
        if (user.username == specialCaseuserstoGet2Percent) {
          percentage += 2;
        }
        if (user.username == specialCaseuserstoGet7Percent) {
          if (isGuduruGangasharFlex) {
            percentage += 3;
          } else {
            percentage += 7;
          }
        }
        if (user.username == specialCaseuserstoGet4Percent) {
          if (isGuduruGangasharFlex) {
            percentage += 4;
          }
        }
        if (user.username == "JAIMAX156VODZ") {
          if (isBollePalliKrishnamRajuExcuded) {
            percentage = 0;
          } else {
            percentage;
          }
        }
      } else {
        if (directRefsCount < 11) {
          percentage = basePercentage;
          if (specialCaseuserstoGet5Percent.includes(user.username)) {
            percentage += 5;
          }
          if (user.username == specialCaseuserstoGet2Percent) {
            percentage += 2;
          }
          if (user.username == specialCaseuserstoGet7Percent) {
            if (isGuduruGangasharFlex) {
              percentage += 3;
            } else {
              percentage += 7;
            }
          }
          if (user.username == specialCaseuserstoGet4Percent) {
            if (isGuduruGangasharFlex) {
              percentage += 4;
            }
          }
          if (user.username == "JAIMAX156VODZ") {
            if (isBollePalliKrishnamRajuExcuded) {
              percentage = 0;
            } else {
              percentage;
            }
          }

          const commissionAmount = (amount * percentage) / 100;
          const userToawardtempsuperbonus = await User.findOne({
            username: user.username,
            isVerified: true,
          });

          if (userToawardtempsuperbonus) {
            userToawardtempsuperbonus.tempSuperBonus =
              (userToawardtempsuperbonus.tempSuperBonus || 0) +
              commissionAmount;
            await userToawardtempsuperbonus.save();
          }
          continue;
        }
        /// award special case here
        percentage = basePercentage;
        if (specialCaseuserstoGet5Percent.includes(user.username)) {
          percentage += 5;
        }
        if (user.username == specialCaseuserstoGet2Percent) {
          percentage += 2;
        }
        if (user.username == specialCaseuserstoGet7Percent) {
          if (isGuduruGangasharFlex) {
            percentage += 3;
          } else {
            percentage += 7;
          }
        }
        if (user.username == specialCaseuserstoGet4Percent) {
          if (isGuduruGangasharFlex) {
            percentage += 4;
          }
        }
        if (user.username == "JAIMAX156VODZ") {
          if (isBollePalliKrishnamRajuExcuded) {
            percentage = 0;
          } else {
            percentage;
          }
        }
      }

      const commissionAmount = (amount * percentage) / 100;
      user.Inr += commissionAmount;

      let transactionId;
      while (true) {
        transactionId = await this.generateRandomUsername();
        const exists = await bonusTransaction.exists({ transactionId });
        if (!exists) break;
      }

      await bonusTransaction.create({
        userId: user._id,
        name: user.name,
        email: user.email,
        transactionId: transactionId,
        transactionDate: new Date(),
        transactionType: "LAYER_BONUS",
        transactionAmount: commissionAmount,
        note: `Disbursing ${percentage}% to ${layerItem.username} from layer ${layerIndex} (DirectRefs: ${directRefsCount}) = ₹${commissionAmount} commission helped user ${comissionHelpedUsername}`,
        createdBy: user._id,
      });

      await user.save();
    }
  }




  
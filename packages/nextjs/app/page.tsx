"use client";

import Image from "next/image";
import type { NextPage } from "next";
import { useAccount } from "wagmi";
import { Address } from "~~/components/scaffold-eth";

const Home: NextPage = () => {
  const { address: connectedAddress } = useAccount();

  return (
    <>
      <div className="flex flex-col grow pt-10">
        <div className="px-5">
          <h1 className="text-center">
            <span className="block text-2xl mb-2">Welcome to</span>
            <span className="block text-4xl font-bold">Grain Finance</span>
            <span className="block text-xl font-medium">Decentralized Lending Platform</span>
          </h1>

          <div className="flex justify-center items-center space-x-2 flex-col mt-4">
            <p className="my-2 font-medium">Connected as:</p>
            <Address address={connectedAddress} />
          </div>

          <div className="flex items-center flex-col flex-grow mt-8">
            <div className="px-5 w-[90%]">
              <div className="flex flex-col items-center justify-center">
                <Image
                  src="/hero.png"
                  width="727"
                  height="231"
                  alt="platform banner"
                  className="rounded-xl border-4 border-primary"
                />
                <div className="max-w-3xl">
                  <p className="text-center text-lg mt-8">
                    Deposit ETH as collateral and borrow stable assets securely. Our protocol ensures your loans remain
                    and automatically manages liquidations when needed.
                  </p>
                  <p className="text-center text-lg mt-4">Simple. Transparent. Non-custodial.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grow bg-base-300 w-full mt-16 px-8 py-12">
          <div className="flex justify-center items-center gap-12 flex-col md:flex-row">
            <div className="flex flex-col bg-base-100 px-10 py-10 text-center items-center max-w-xs rounded-3xl">
              <p className="text-xl font-semibold mb-2">Your Loans</p>
              <p>View and manage your active borrow positions.</p>
            </div>
            <div className="flex flex-col bg-base-100 px-10 py-10 text-center items-center max-w-xs rounded-3xl">
              <p className="text-xl font-semibold mb-2">Deposit Collateral</p>
              <p>Secure your loan by locking ETH into the protocol.</p>
            </div>
            <div className="flex flex-col bg-base-100 px-10 py-10 text-center items-center max-w-xs rounded-3xl">
              <p className="text-xl font-semibold mb-2">Borrow Assets</p>
              <p>Take out stablecoin loans backed by your collateral.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;

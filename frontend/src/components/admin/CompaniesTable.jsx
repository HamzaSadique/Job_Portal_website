import React, { useEffect, useState } from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { Avatar, AvatarImage } from '../ui/avatar'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Edit2, MoreHorizontal } from 'lucide-react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'


const CompaniesTable = () => {
    const { companies, searchCompanyByText } = useSelector((store) => store.company);
    const [filterCompany, setFilterCompany] = useState(companies);
    const navigate = useNavigate();

    useEffect(() => {
        const filteredCompany = companies.length >= 0 && companies.filter((company) => {
            if (!searchCompanyByText) {
                return true
            };
            return  company?.name?.toLowerCase().includes(searchCompanyByText.toLowerCase());
        });
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setFilterCompany(filteredCompany);
    }, [companies, searchCompanyByText])

    return (
        <div className='mt-5 px-28 w-fit mx-auto'>
            <Table className="table-fixed">
                <TableCaption>A List Of Your Recent Registered Companies</TableCaption>
                <TableHeader>
                    <TableRow >
                        <TableHead>Logo</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead className='text-right'>Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {
                        filterCompany.map((company) => (
                            
                            <TableRow key={company._id || company.id || company.name}>
                                <TableCell>
                                    <Avatar>
                                        <AvatarImage src={company.logo} />
                                    </Avatar>
                                </TableCell>
                                <TableCell className="text-left">{company.name}</TableCell>
                                <TableCell className="text-left">{company.createdAt ? company.createdAt.split('T')[0] : 'NA'}</TableCell>
                                <TableCell className='text-right cursor-pointer'>
                                    <Popover>
                                        <PopoverTrigger><MoreHorizontal /></PopoverTrigger>
                                        <PopoverContent className="w-40 bg-white shadow-xl border border-slate-200 rounded-lg z-50">
                                            <div onClick={() => navigate(`/admin/companies/${company._id}`)} className='flex items-center gap-2 w-fit cursor-pointer'>
                                                <Edit2 className='w-4' />
                                                <span>Edit</span>
                                            </div>
                                        </PopoverContent>
                                    </Popover>
                                </TableCell>
                            </TableRow>
                            
                        ))
                    }
                </TableBody>
            </Table>
        </div>
    )
}

export default CompaniesTable
